import uuid
import pytest
from models.user import User


def test_user_has_unique_id():
    u1 = User("alice")
    u2 = User("bob")
    assert u1.id != u2.id


def test_user_id_is_valid_uuid():
    u = User("alice")
    parsed = uuid.UUID(u.id)
    assert str(parsed) == u.id


def test_user_stores_username():
    u = User("jaden")
    assert u.username == "jaden"


def test_user_annotations_start_empty():
    u = User("alice")
    assert u.annotations == []
    assert isinstance(u.annotations, list)


def test_add_annotation_appends():
    from unittest.mock import MagicMock
    u = User("alice")
    fake_annotation = MagicMock()
    u.add_annotation(fake_annotation)
    assert len(u.annotations) == 1
    assert u.annotations[0] is fake_annotation


def test_add_multiple_annotations():
    from unittest.mock import MagicMock
    u = User("alice")
    for _ in range(5):
        u.add_annotation(MagicMock())
    assert len(u.annotations) == 5


def test_repr_contains_username():
    u = User("testuser")
    assert "testuser" in repr(u)
