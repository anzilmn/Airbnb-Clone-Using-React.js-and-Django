from django.urls import path
from .views import (
    ListingList, 
    ListingDetail, 
    register_user, 
    create_booking,
    my_bookings,  # <-- Add this import
    toggle_favorite,
    add_review,
    chat_view,
    get_categories
    
)

urlpatterns = [
    path('api/listings/', ListingList.as_view(), name='listing-list'),
    path('api/listings/<int:pk>/', ListingDetail.as_view(), name='listing-detail'),
    path('api/register/', register_user, name='register'),
    
    # Check this out, vro:
    # POST here creates a booking, GET here fetches yours
    path('api/bookings/', create_booking, name='create-booking'), 
    path('api/my-bookings/', my_bookings, name='my-bookings'), # <-- ADD THIS LINE
    
    path('api/listings/<int:pk>/favorite/', toggle_favorite),
    path('api/listings/<int:pk>/review/', add_review),
    path('api/chat/<int:listing_id>/<int:receiver_id>/', chat_view),
    path('api/categories/', get_categories),
]