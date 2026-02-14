#!/usr/bin/env python3

"""
Simple Hello World script in Python
"""

import datetime

def main():
    print("Hello, World!")
    print("This is a Python hello world script.")
    print(f"Current timestamp: {datetime.datetime.now().isoformat()}")

if __name__ == "__main__":
    main()