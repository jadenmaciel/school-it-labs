import uuid
from datetime import datetime
import pytest
from models.book import Book


def test_book_has_unique_id():
    b1 = Book("Dune", "content one")
    b2 = Book("1984", "content two")
    assert b1.id != b2.id


def test_book_id_is_valid_uuid():
    b = Book("Dune", "some content")
    parsed = uuid.UUID(b.id)
    assert str(parsed) == b.id


def test_book_stores_title():
    b = Book("The Great Gatsby", "content")
    assert b.title == "The Great Gatsby"


def test_book_stores_content():
    content = "It was the best of times, it was the worst of times."
    b = Book("A Tale of Two Cities", content)
    assert b.content == content


def test_book_import_date_is_datetime():
    b = Book("Hamlet", "To be or not to be")
    assert isinstance(b.import_date, datetime)


def test_book_import_date_is_recent():
    before = datetime.now()
    b = Book("Hamlet", "To be or not to be")
    after = datetime.now()
    assert before <= b.import_date <= after


def test_repr_contains_title():
    b = Book("Moby Dick", "Call me Ishmael")
    assert "Moby Dick" in repr(b)
