from django.shortcuts import render
from rest_framework.decorators import api_view
from rest_framework.response import Response
import requests

@api_view(['GET'])
def search_books(request):
    query = request.GET.get('q', '')
    if not query:
        return Response({'error': 'No book provided.'}, status=400)
    
    # Open Library API
    url = f'https://openlibrary.org/search.json?q={query}'
    resp = requests.get(url)
    data = resp.json()

    # Format results
    books = []
    for doc in data.get('docs', [])[:10]: # max 10 results
        books.append({
            'title': doc.get('title'),
            'author': ', '.join(doc.get('author_name', [])),
            'cover': f"http://covers.openlibrary.org/b/id/{doc.get('cover_i')}-M.jpg" if doc.get('cover_i') else None,
            'publish_year': doc.get('first_publish_year')
        })
    return Response({'books': books})