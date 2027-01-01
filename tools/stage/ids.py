#!/usr/bin/env python3
"""One name for a class in every subject (1 Jan 2027, before the first ABM video). BFM keeps its plain names (B07b); every other subject
carries its own in front: ABM_A01. In Drive each subject has its folder (BFM/B07b, ABM/A01), in git course/<subject>/<module>/<class>.
  python3 tools/stage/ids.py drive ABM_A01     ->  ABM/A01"""
import os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OLD = {'A01': 'A/A1', 'A07': 'A/A9_incoterms', '00': '00_start', 'S00': '00_start'}


def split(i):
    s, _, c = i.rpartition('_'); return s or 'BFM', c


def drv(i): return '/'.join(split(i))


def script(i):
    """Path from the top of the repo; it may not exist."""
    s, c = split(i); return f'course/{s.lower()}/{OLD.get(c, f"{c[0]}/{c}") if s == "BFM" else f"{c[0]}/{c}"}/script_class.md'


if __name__ == '__main__': print({'drive': drv, 'script': script}[sys.argv[1]](sys.argv[2]))
