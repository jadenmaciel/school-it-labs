import uuid
from datetime import datetime


class Book:
    """Represents an e-book with a title and plain-text content."""

    def __init__(self, title: str, content: str) -> None:
        self.id: str = str(uuid.uuid4())
        self.title: str = title
        self.content: str = content
        self.import_date: datetime = datetime.now()

    def __repr__(self) -> str:
        return f"Book(id={self.id[:8]}..., title={self.title!r})"
