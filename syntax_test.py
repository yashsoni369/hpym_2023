#!/usr/bin/env python3
"""
Comprehensive Python Syntax Test File
======================================

This module demonstrates a wide variety of Python syntax constructs
for testing syntax highlighting and color themes in code editors.

Author: Syntax Test Generator
Version: 1.0.0
License: MIT
"""

from __future__ import annotations

import os
import sys
import re
import json
import math
import asyncio
import functools
import itertools
from typing import (
    Any,
    Dict,
    Generator,
    Generic,
    List,
    Optional,
    Protocol,
    Tuple,
    TypeVar,
    Union,
)
from dataclasses import dataclass, field
from enum import Enum, auto
from abc import ABC, abstractmethod
from contextlib import contextmanager
from collections import defaultdict, namedtuple

# ---------------------------------------------------------------------------
# Constants and module-level variables
# ---------------------------------------------------------------------------

MAX_RETRIES: int = 5
DEFAULT_TIMEOUT: float = 30.0
API_VERSION: str = "v2.1.0"
DEBUG_MODE: bool = False
_PRIVATE_SENTINEL = object()

MAGIC_NUMBERS: Tuple[int, ...] = (0, 1, 1, 2, 3, 5, 8, 13, 21, 34)
HEX_VALUE: int = 0xFF_AA_CC
OCTAL_VALUE: int = 0o755
BINARY_VALUE: int = 0b1010_1100
COMPLEX_NUMBER: complex = 3 + 4j
SCIENTIFIC: float = 6.022e23

MULTILINE_STRING: str = """
This is a multiline string literal
that spans several lines and is useful
for documentation or templates.
"""

RAW_STRING: str = r"C:\Users\test\no_escape\here"
BYTE_STRING: bytes = b"\x00\x01\x02\xff"
F_STRING_EXAMPLE: str = f"Running Python {sys.version_info.major}.{sys.version_info.minor}"

# ---------------------------------------------------------------------------
# Enums
# ---------------------------------------------------------------------------


class Color(Enum):
    """Enumeration of basic colors."""

    RED = auto()
    GREEN = auto()
    BLUE = auto()
    YELLOW = "#FFFF00"
    MAGENTA = (255, 0, 255)


class HttpMethod(str, Enum):
    GET = "GET"
    POST = "POST"
    PUT = "PUT"
    DELETE = "DELETE"
    PATCH = "PATCH"


# ---------------------------------------------------------------------------
# Type variables and protocols
# ---------------------------------------------------------------------------

T = TypeVar("T")
K = TypeVar("K")
V = TypeVar("V")

Point = namedtuple("Point", ["x", "y", "z"])


class Comparable(Protocol):
    """Protocol for objects that support comparison."""

    def __lt__(self, other: Any) -> bool: ...
    def __le__(self, other: Any) -> bool: ...


# ---------------------------------------------------------------------------
# Dataclasses
# ---------------------------------------------------------------------------


@dataclass(frozen=True)
class Config:
    """Immutable configuration container."""

    host: str = "localhost"
    port: int = 8080
    debug: bool = False
    tags: List[str] = field(default_factory=list)
    metadata: Dict[str, Any] = field(default_factory=dict)

    @property
    def base_url(self) -> str:
        scheme = "http" if not self.debug else "https"
        return f"{scheme}://{self.host}:{self.port}"


@dataclass
class TreeNode(Generic[T]):
    """Generic binary tree node."""

    value: T
    left: Optional[TreeNode[T]] = None
    right: Optional[TreeNode[T]] = None

    def __repr__(self) -> str:
        return f"TreeNode({self.value!r})"


# ---------------------------------------------------------------------------
# Abstract base class and inheritance
# ---------------------------------------------------------------------------


class Shape(ABC):
    """Abstract base class for geometric shapes."""

    _instance_count: int = 0

    def __init_subclass__(cls, **kwargs: Any) -> None:
        super().__init_subclass__(**kwargs)
        Shape._instance_count += 1

    @abstractmethod
    def area(self) -> float:
        """Calculate the area of the shape."""
        ...

    @abstractmethod
    def perimeter(self) -> float:
        """Calculate the perimeter of the shape."""
        ...

    def __str__(self) -> str:
        return f"{self.__class__.__name__}(area={self.area():.2f})"


class Circle(Shape):
    """A circle defined by its radius."""

    __slots__ = ("_radius",)

    def __init__(self, radius: float) -> None:
        if radius <= 0:
            raise ValueError(f"Radius must be positive, got {radius}")
        self._radius = radius

    @property
    def radius(self) -> float:
        return self._radius

    def area(self) -> float:
        return math.pi * self._radius ** 2

    def perimeter(self) -> float:
        return 2 * math.pi * self._radius


class Rectangle(Shape):
    """A rectangle defined by width and height."""

    def __init__(self, width: float, height: float) -> None:
        self.width = width
        self.height = height

    def area(self) -> float:
        return self.width * self.height

    def perimeter(self) -> float:
        return 2 * (self.width + self.height)

    def __eq__(self, other: object) -> bool:
        if not isinstance(other, Rectangle):
            return NotImplemented
        return self.width == other.width and self.height == other.height

    def __hash__(self) -> int:
        return hash((self.width, self.height))


# ---------------------------------------------------------------------------
# Decorators
# ---------------------------------------------------------------------------


def retry(max_attempts: int = 3, delay: float = 1.0):
    """Decorator factory for retrying failed function calls."""

    def decorator(func):
        @functools.wraps(func)
        def wrapper(*args, **kwargs):
            last_exception: Optional[Exception] = None
            for attempt in range(1, max_attempts + 1):
                try:
                    return func(*args, **kwargs)
                except Exception as exc:
                    last_exception = exc
                    if attempt < max_attempts:
                        print(f"Attempt {attempt} failed: {exc!r}, retrying...")
            raise RuntimeError(
                f"All {max_attempts} attempts failed"
            ) from last_exception

        return wrapper

    return decorator


def singleton(cls):
    """Class decorator that enforces the singleton pattern."""
    instances: Dict[type, Any] = {}

    @functools.wraps(cls)
    def get_instance(*args, **kwargs):
        if cls not in instances:
            instances[cls] = cls(*args, **kwargs)
        return instances[cls]

    return get_instance


# ---------------------------------------------------------------------------
# Context managers
# ---------------------------------------------------------------------------


@contextmanager
def timer(label: str = "Block"):
    """Context manager that measures execution time."""
    import time

    start = time.perf_counter()
    try:
        yield
    finally:
        elapsed = time.perf_counter() - start
        print(f"{label} took {elapsed:.4f}s")


# ---------------------------------------------------------------------------
# Generators and iterators
# ---------------------------------------------------------------------------


def fibonacci(limit: int) -> Generator[int, None, None]:
    """Generate Fibonacci numbers up to a limit."""
    a, b = 0, 1
    while a < limit:
        yield a
        a, b = b, a + b


def chunked(iterable, size: int):
    """Split an iterable into chunks of a given size."""
    iterator = iter(iterable)
    while True:
        chunk = list(itertools.islice(iterator, size))
        if not chunk:
            break
        yield chunk


# ---------------------------------------------------------------------------
# Async / Await
# ---------------------------------------------------------------------------


async def fetch_data(url: str, timeout: float = DEFAULT_TIMEOUT) -> dict:
    """Simulate an async HTTP fetch."""
    await asyncio.sleep(0.01)
    return {"url": url, "status": 200, "data": None}


async def process_urls(urls: List[str]) -> List[dict]:
    """Process multiple URLs concurrently."""
    tasks = [asyncio.create_task(fetch_data(u)) for u in urls]
    results = await asyncio.gather(*tasks, return_exceptions=True)
    return [r for r in results if isinstance(r, dict)]


# ---------------------------------------------------------------------------
# Pattern matching (Python 3.10+)
# ---------------------------------------------------------------------------


def classify_value(value: Any) -> str:
    """Classify a value using structural pattern matching."""
    match value:
        case None:
            return "nothing"
        case bool():
            return "boolean"
        case int(n) if n < 0:
            return "negative integer"
        case int():
            return "positive integer"
        case float():
            return "floating point"
        case str() as s if len(s) == 0:
            return "empty string"
        case str():
            return "string"
        case []:
            return "empty list"
        case [_, *rest]:
            return f"list with {1 + len(rest)} elements"
        case {"type": "error", "message": msg}:
            return f"error: {msg}"
        case _:
            return "unknown"


# ---------------------------------------------------------------------------
# Exception hierarchy
# ---------------------------------------------------------------------------


class AppError(Exception):
    """Base application error."""

    def __init__(self, message: str, code: int = 500) -> None:
        super().__init__(message)
        self.code = code


class NotFoundError(AppError):
    """Resource not found."""

    def __init__(self, resource: str) -> None:
        super().__init__(f"{resource} not found", code=404)


class ValidationError(AppError):
    """Input validation failed."""

    def __init__(self, field: str, reason: str) -> None:
        super().__init__(f"Validation failed for '{field}': {reason}", code=422)
        self.field = field
        self.reason = reason


# ---------------------------------------------------------------------------
# Comprehensions and functional constructs
# ---------------------------------------------------------------------------


def demonstrate_comprehensions() -> None:
    """Showcase various comprehension styles."""

    # List comprehension with condition
    evens = [x for x in range(50) if x % 2 == 0]

    # Nested list comprehension
    matrix = [[i * j for j in range(5)] for i in range(5)]

    # Dict comprehension
    word_lengths = {word: len(word) for word in ["alpha", "beta", "gamma", "delta"]}

    # Set comprehension
    unique_remainders = {n % 7 for n in range(100)}

    # Generator expression
    total = sum(x ** 2 for x in range(1, 101))

    # Walrus operator
    data = [1, 5, 3, 8, 2, 9, 4, 7, 6]
    filtered = [y for x in data if (y := x * 2) > 8]

    # Map / filter / reduce
    squared = list(map(lambda x: x ** 2, range(10)))
    positives = list(filter(lambda x: x > 0, [-3, -1, 0, 2, 5]))
    product = functools.reduce(lambda a, b: a * b, range(1, 6), 1)

    # Chained comparisons and ternary
    value = 42
    label = "big" if value > 100 else "medium" if value > 10 else "small"
    in_range = 10 <= value <= 50

    print(
        f"evens={len(evens)}, matrix={len(matrix)}, "
        f"words={word_lengths}, remainders={len(unique_remainders)}, "
        f"total={total}, filtered={filtered}, "
        f"squared={squared[:3]}..., positives={positives}, "
        f"product={product}, label={label}, in_range={in_range}"
    )


# ---------------------------------------------------------------------------
# String and regex operations
# ---------------------------------------------------------------------------


def parse_log_line(line: str) -> Optional[Dict[str, str]]:
    """Parse a structured log line using regex."""
    pattern = re.compile(
        r"^(?P<timestamp>\d{4}-\d{2}-\d{2}T[\d:]+)\s+"
        r"\[(?P<level>DEBUG|INFO|WARN|ERROR)\]\s+"
        r"(?P<message>.+)$"
    )
    if match := pattern.match(line):
        return match.groupdict()
    return None


# ---------------------------------------------------------------------------
# Dunder / magic methods showcase
# ---------------------------------------------------------------------------


class Vector:
    """2D vector with rich operator overloading."""

    def __init__(self, x: float, y: float) -> None:
        self.x = x
        self.y = y

    def __add__(self, other: Vector) -> Vector:
        return Vector(self.x + other.x, self.y + other.y)

    def __sub__(self, other: Vector) -> Vector:
        return Vector(self.x - other.x, self.y - other.y)

    def __mul__(self, scalar: float) -> Vector:
        return Vector(self.x * scalar, self.y * scalar)

    def __rmul__(self, scalar: float) -> Vector:
        return self.__mul__(scalar)

    def __abs__(self) -> float:
        return math.hypot(self.x, self.y)

    def __bool__(self) -> bool:
        return self.x != 0 or self.y != 0

    def __iter__(self):
        yield self.x
        yield self.y

    def __getitem__(self, index: int) -> float:
        return (self.x, self.y)[index]

    def __repr__(self) -> str:
        return f"Vector({self.x}, {self.y})"

    def __format__(self, spec: str) -> str:
        if spec == "p":
            return f"({self.x}, {self.y})"
        return repr(self)

    def dot(self, other: Vector) -> float:
        """Compute the dot product."""
        return self.x * other.x + self.y * other.y


# ---------------------------------------------------------------------------
# Main entry point
# ---------------------------------------------------------------------------


def main() -> None:
    """Run all demonstrations."""

    # --- Shapes ---
    circle = Circle(radius=5.0)
    rect = Rectangle(width=4.0, height=6.0)
    print(f"Circle: {circle}, Perimeter: {circle.perimeter():.2f}")
    print(f"Rectangle: {rect}, Perimeter: {rect.perimeter():.2f}")

    # --- Config ---
    cfg = Config(host="api.example.com", port=443, debug=True, tags=["prod", "v2"])
    print(f"Config URL: {cfg.base_url}")

    # --- Tree ---
    tree = TreeNode(
        value=10,
        left=TreeNode(5, left=TreeNode(2), right=TreeNode(7)),
        right=TreeNode(15),
    )
    print(f"Tree root: {tree}")

    # --- Fibonacci ---
    fibs = list(fibonacci(100))
    print(f"Fibonacci: {fibs}")

    # --- Chunked ---
    chunks = list(chunked(range(10), 3))
    print(f"Chunks: {chunks}")

    # --- Pattern matching ---
    test_values: list = [None, True, -7, 42, 3.14, "", "hello", [], [1, 2, 3]]
    for val in test_values:
        print(f"  {val!r:>15} -> {classify_value(val)}")

    # --- Comprehensions ---
    demonstrate_comprehensions()

    # --- Log parsing ---
    sample_log = "2026-03-07T12:00:00 [INFO] Server started on port 8080"
    parsed = parse_log_line(sample_log)
    print(f"Parsed log: {json.dumps(parsed, indent=2)}")

    # --- Vectors ---
    v1 = Vector(3, 4)
    v2 = Vector(1, 2)
    print(f"v1 + v2 = {v1 + v2}")
    print(f"|v1| = {abs(v1):.2f}")
    print(f"v1 · v2 = {v1.dot(v2)}")
    print(f"v1 * 3 = {v1 * 3}")
    print(f"v1 formatted: {v1:p}")

    # --- Exceptions ---
    try:
        raise NotFoundError("User#42")
    except AppError as err:
        print(f"Caught: [{err.code}] {err}")

    try:
        raise ValidationError("email", "must contain @")
    except ValidationError as err:
        print(f"Validation: {err.field} - {err.reason}")

    # --- Enum usage ---
    for color in Color:
        print(f"  {color.name}: {color.value}")

    # --- Misc syntax ---
    mapping: dict = {"a": 1, "b": 2, "c": 3}
    merged = {**mapping, "d": 4, "e": 5}
    keys = [*merged.keys()]

    assert len(merged) == 5, "Merge failed"
    assert all(isinstance(k, str) for k in keys)

    # Unpacking
    first, *middle, last = range(10)
    print(f"Unpack: first={first}, middle={middle}, last={last}")

    # Conditional expression chain
    status_code = 201
    status_text = (
        "OK" if status_code == 200
        else "Created" if status_code == 201
        else "Not Found" if status_code == 404
        else "Error"
    )
    print(f"HTTP {status_code}: {status_text}")

    print("\n✅ All syntax demonstrations completed successfully.")


if __name__ == "__main__":
    main()
