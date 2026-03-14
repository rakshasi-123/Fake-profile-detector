"""Setup script: installs dependencies and trains the model."""
import subprocess
import sys


def main():
    print("=" * 50)
    print("Fake Profile Detector - Setup")
    print("=" * 50)

    print("\n[1/2] Installing dependencies...")
    subprocess.check_call(
        [sys.executable, "-m", "pip", "install", "-r", "requirements.txt"]
    )

    print("\n[2/2] Training model...")
    from train_model import train

    train()

    print("\n" + "=" * 50)
    print("Setup complete! Run the server with:")
    print("  python app.py")
    print("=" * 50)


if __name__ == "__main__":
    main()
