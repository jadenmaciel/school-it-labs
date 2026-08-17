import uuid


class User:
    """Represents a reader who can annotate books."""

    def __init__(self, username: str) -> None:
        self.id: str = str(uuid.uuid4())
        self.username: str = username
        self.annotations: list = []

    def add_annotation(self, annotation) -> None:
        """Attach an Annotation to this user's history."""
        self.annotations.append(annotation)

    def __repr__(self) -> str:
        return f"User(id={self.id[:8]}..., username={self.username!r})"
