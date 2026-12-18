"""Keep simultaneous Make invocations out of the same book's TeX cache."""

import os
from pathlib import Path
import sys


def main():
    build = Path("build")
    build.mkdir(exist_ok=True)
    with (build / ".make.lock").open("a+b") as lock:
        if os.name == "nt":
            import msvcrt
            import subprocess
            msvcrt.locking(lock.fileno(), msvcrt.LK_LOCK, 1)
            return subprocess.call(sys.argv[1:])

        import fcntl
        fcntl.flock(lock, fcntl.LOCK_EX)
        # Keep the lock through the recursive make, including PDF publication.
        # The OS releases it even if the build fails or is interrupted.
        os.set_inheritable(lock.fileno(), True)
        os.execvp(sys.argv[1], sys.argv[1:])


if __name__ == "__main__":
    sys.exit(main())
