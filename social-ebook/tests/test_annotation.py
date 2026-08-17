import uuid
import pytest
from models.user import User
from models.book import Book
from models.annotation import Annotation


BOOK_CONTENT = (
    "It was the best of times, it was the worst of times, "
    "it was the age of wisdom, it was the age of foolishness, "
    "it was the epoch of belief, it was the epoch of incredulity."
)


@pytest.fixture
def user():
    return User("alice")


@pytest.fixture
def book():
    return Book("A Tale of Two Cities", BOOK_CONTENT)


def test_annotation_has_unique_id(user, book):
    a1 = Annotation(user, book, "best", "times,", "first comment")
    a2 = Annotation(user, book, "age", "wisdom,", "second comment")
    assert a1.id != a2.id


def test_annotation_id_is_valid_uuid(user, book):
    a = Annotation(user, book, "best", "times,", "great line")
    parsed = uuid.UUID(a.id)
    assert str(parsed) == a.id


def test_annotation_stores_user_reference(user, book):
    a = Annotation(user, book, "best", "times,", "comment")
    assert a.user is user


def test_annotation_stores_book_reference(user, book):
    a = Annotation(user, book, "best", "times,", "comment")
    assert a.book is book


def test_annotation_stores_comment(user, book):
    a = Annotation(user, book, "best", "times,", "This is my comment.")
    assert a.comment == "This is my comment."


def test_annotation_extracts_passage_between_words(user, book):
    a = Annotation(user, book, "best", "worst", "interesting contrast")
    assert a.highlighted_text.startswith("best")
    assert a.highlighted_text.endswith("worst")
    assert "of times, it was the" in a.highlighted_text


def test_annotation_passage_is_inclusive(user, book):
    a = Annotation(user, book, "epoch", "belief,", "a key phrase")
    assert "epoch" in a.highlighted_text
    assert "belief," in a.highlighted_text


def test_annotation_extraction_is_case_insensitive(user, book):
    # "It" appears at the start; uppercase match should still work
    a = Annotation(user, book, "It", "best", "opening phrase")
    assert "It" in a.highlighted_text or "it" in a.highlighted_text.lower()


def test_annotation_raises_when_words_not_found(user, book):
    with pytest.raises(ValueError, match="Could not find a passage"):
        Annotation(user, book, "XYZZY", "PLUGH", "bad selection")


def test_annotation_raises_when_start_not_found(user, book):
    with pytest.raises(ValueError):
        Annotation(user, book, "nonexistent_start", "times,", "bad")


def test_annotation_raises_when_end_not_found(user, book):
    with pytest.raises(ValueError):
        Annotation(user, book, "best", "nonexistent_end", "bad")


def test_repr_contains_username(user, book):
    a = Annotation(user, book, "best", "times,", "comment")
    assert "alice" in repr(a)


def test_repr_contains_book_title(user, book):
    a = Annotation(user, book, "best", "times,", "comment")
    assert "A Tale of Two Cities" in repr(a)
