from PIL import Image, ImageDraw, ImageFont
import os

def create_placeholder(filename, text, color):
    img = Image.new('RGB', (1920, 1080), color=color)
    d = ImageDraw.Draw(img)
    
    # Try to load a font, fallback to default
    try:
        font = ImageFont.truetype("Arial", 100)
    except:
        font = ImageFont.load_default()
        
    # Calculate text position (approximate centering)
    text_color = (255, 255, 255)
    d.text((50, 500), text, fill=text_color, font=font)
    
    img.save(filename)
    print(f"Created {filename}")

projects = [
    ("project-vaidic.jpg", "Vaidic Tea", "#537e33"),
    ("project-owl.jpg", "The Hungry Owl", "#1a1a1a"),
    ("project-films.jpg", "Dhrumik Films", "#333333"),
    ("project-credsoft.jpg", "Credsoft Tech", "#004488")
]

for filename, text, color in projects:
    create_placeholder(filename, text, color)
