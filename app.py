from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
import easyocr
import os

app = Flask(__name__)
CORS(app)

reader = easyocr.Reader(['en'])

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/ocr', methods=['POST'])
def ocr():
    if 'image' not in request.files:
        return jsonify({'error': 'No image uploaded'}), 400

    image = request.files['image']
    image_path = os.path.join('temp.jpg')
    image.save(image_path)

    try:
        result = reader.readtext(image_path, detail=0)
        extracted_text = '\n'.join(result)
        return jsonify({'text': extracted_text})
    except Exception as e:
        return jsonify({'error': str(e)}), 500
    finally:
        if os.path.exists(image_path):
            os.remove(image_path)

if __name__ == '__main__':
    app.run(debug=True)
