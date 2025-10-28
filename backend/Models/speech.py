import os
import speech_recognition as sr
from moviepy.editor import VideoFileClip, concatenate_videoclips

VIDEO_DIR = "videos"

def recognize_speech():
    r = sr.Recognizer()
    with sr.Microphone() as source:
        print("🎤 Speak now...")
        audio = r.listen(source)
    try:
        text = r.recognize_google(audio)
        print(f"🗣 You said: {text}")
        return text.lower()
    except Exception as e:
        print("❌ Error recognizing speech:", e)
        return ""

def play_sign_sequence(text):
    words = text.lower().split()
    clips = []
    for word in words:
        for ext in [".mp4", ".avi", ".mov"]:
            path = os.path.join(VIDEO_DIR, f"{word}{ext}")
            if os.path.exists(path):
                print(f"🎞 Adding: {word}")
                clips.append(VideoFileClip(path))
                break
        else:
            print(f"⚠ No video found for '{word}'")
    if not clips:
        print("❌ No matching videos found.")
        return

    final = concatenate_videoclips(clips, method="compose")
    try:
        final.preview(fps=24, audio=False)
    except Exception as e:
        print("⚠ Preview failed, exporting to file instead:", e)
        final.write_videofile("output.mp4", codec="libx264", audio=False)
        os.startfile("output.mp4")
    finally:
        for c in clips:
            c.close()
        final.close()

if __name__ == "__main__":
    spoken_text = recognize_speech()
    if spoken_text:
        play_sign_sequence(spoken_text)
