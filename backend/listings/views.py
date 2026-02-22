from django.contrib.auth.models import User
from rest_framework import generics, permissions, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from .models import Listing, Booking
from .serializers import ListingSerializer

# 1. View for the Grid (Handles Category & Location Search)
class ListingList(generics.ListCreateAPIView):
    serializer_class = ListingSerializer

    def get_queryset(self):
        queryset = Listing.objects.all()
        category = self.request.query_params.get('category')
        location = self.request.query_params.get('location')

        if category:
            queryset = queryset.filter(category__iexact=category)
        
        if location:
            queryset = queryset.filter(location__icontains=location)
            
        return queryset

# 2. View for the Single Page
class ListingDetail(generics.RetrieveAPIView):
    queryset = Listing.objects.all()
    serializer_class = ListingSerializer

# 3. User Registration
@api_view(['POST'])
@permission_classes([permissions.AllowAny])
def register_user(request):
    username = request.data.get('username')
    password = request.data.get('password')
    email = request.data.get('email')
    
    if User.objects.filter(username=username).exists():
        return Response({"error": "Username taken, vro!"}, status=status.HTTP_400_BAD_REQUEST)
    
    user = User.objects.create_user(username=username, password=password, email=email)
    return Response({"message": "User created! 🚀"}, status=status.HTTP_201_CREATED)



# 4. Create a Booking
from .models import Booking
from rest_framework import status
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from rest_framework import permissions

@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def create_booking(request):
    data = request.data
    try:
        # 🔥 THE REFINEMENT: Conflict Check
        # Check if any existing booking overlaps with requested dates
        # Logic: (StartA <= EndB) and (EndA >= StartB)
        overlapping_bookings = Booking.objects.filter(
            listing_id=data['listing_id'],
            check_in__lt=data['check_out'],  # Existing check-in is before new check-out
            check_out__gt=data['check_in']   # Existing check-out is after new check-in
        ).exists()

        if overlapping_bookings:
            return Response(
                {"error": "Vro, these dates are already taken! Try another range. 📅"}, 
                status=status.HTTP_400_BAD_REQUEST
            )

        # If no conflict, create the booking
        booking = Booking.objects.create(
            user=request.user,
            listing_id=data['listing_id'],
            check_in=data['check_in'],
            check_out=data['check_out'],
            total_price=data['total_price']
        )
        return Response({"message": "Booking successful! Pack your bags! 🏠✈️"}, status=status.HTTP_201_CREATED)

    except Exception as e:
        return Response({"error": f"Something went wrong, vro: {str(e)}"}, status=status.HTTP_400_BAD_REQUEST)
    


# 5. Get User's Bookings
@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def my_bookings(request):
    user_bookings = Booking.objects.filter(user=request.user)
    data = []
    for b in user_bookings:
        data.append({
            "id": b.id,
            "listing_title": b.listing.title,
            "check_in": b.check_in,
            "check_out": b.check_out,
            "total_price": b.total_price,
            "image": b.listing.image.url if b.listing.image else None
        })
    return Response(data)





@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def toggle_favorite(request, pk):
    listing = Listing.objects.get(pk=pk)
    if request.user in listing.favorites.all():
        listing.favorites.remove(request.user)
        return Response({"message": "Removed from wishlist ❤️", "is_favorite": False})
    else:
        listing.favorites.add(request.user)
        return Response({"message": "Added to wishlist 💖", "is_favorite": True})
    


@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def get_profile(request):
    user = request.user
    # Calculate stats: How many houses has this user uploaded?
    listing_count = Listing.objects.filter(owner=user).count() # Ensure you added 'owner' to Listing model!
    
    return Response({
        "username": user.username,
        "email": user.email,
        "avatar": request.build_absolute_uri(user.profile.avatar.url) if user.profile.avatar else None,
        "listing_count": listing_count,
    })


from .models import Message

from django.db import models  # THIS FIXES "models is not defined"
from rest_framework import permissions, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response

# Import your models and serializers
from .models import Message, Listing
from .serializers import MessageSerializer  # THIS FIXES "MessageSerializer is not defined"

@api_view(['POST', 'GET'])
@permission_classes([permissions.IsAuthenticated])
def chat_view(request, listing_id, receiver_id):
    if request.method == 'POST':
        Message.objects.create(
            sender=request.user,
            receiver_id=receiver_id,
            listing_id=listing_id,
            content=request.data.get('content')
        )
        return Response({"message": "Sent!"})
    
    # GET: Fetch messages
    # models.Q allows us to use OR logic ( | ) to get both sent and received messages
    messages = Message.objects.filter(listing_id=listing_id).filter(
        models.Q(sender=request.user, receiver_id=receiver_id) | 
        models.Q(sender_id=receiver_id, receiver=request.user)
    ).order_by('timestamp')

    # Passing 'context={'request': request}' is vital for the 'is_sender' logic!
    serializer = MessageSerializer(messages, many=True, context={'request': request})
    return Response(serializer.data)


from .models import Review
@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def add_review(request, pk):
    listing = Listing.objects.get(pk=pk)
    Review.objects.create(
        user=request.user,
        listing=listing,
        rating=request.data.get('rating'),
        comment=request.data.get('comment')
    )
    return Response({"message": "Review added! ⭐"}, status=status.HTTP_201_CREATED)    



@api_view(['GET'])
def get_categories(request):
    # This gets all unique category names from your Listing table
    categories = Listing.objects.values_list('category', flat=True).distinct()
    return Response(list(categories))