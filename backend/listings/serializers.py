from rest_framework import serializers
from .models import Listing, Message, Review

class ReviewSerializer(serializers.ModelSerializer):
    username = serializers.ReadOnlyField(source='user.username')

    class Meta:
        model = Review
        fields = ['id', 'username', 'rating', 'comment', 'created_at']

class MessageSerializer(serializers.ModelSerializer):
    is_sender = serializers.SerializerMethodField()

    class Meta:
        model = Message
        fields = ['id', 'content', 'timestamp', 'is_sender']

    def get_is_sender(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return obj.sender == request.user
        return False

class ListingSerializer(serializers.ModelSerializer):
    owner_name = serializers.ReadOnlyField(source='owner.username')
    # Nested reviews so they load automatically with the listing
    reviews = ReviewSerializer(many=True, read_only=True)

    class Meta:
        model = Listing
        fields = [
            'id', 'title', 'description', 'price_per_night', 
            'image', 'location', 'owner', 'owner_name', 'reviews', 'created_at'
        ]