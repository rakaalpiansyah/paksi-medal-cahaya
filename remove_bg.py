from PIL import Image

def remove_background(input_path, output_path, tolerance=60):
    img = Image.open(input_path).convert("RGBA")
    data = img.getdata()
    new_data = []
    
    for item in data:
        r, g, b, a = item
        # distance to white (255, 255, 255)
        dist = ((255-r)**2 + (255-g)**2 + (255-b)**2)**0.5
        if dist < tolerance:
            # Smooth transparency
            alpha = int((dist / tolerance) * 255)
            new_data.append((r, g, b, alpha))
        else:
            new_data.append((r, g, b, 255))
            
    img.putdata(new_data)
    img.save(output_path, "PNG")

remove_background("public/logo.jpeg", "public/logo.png")
print("Done")
