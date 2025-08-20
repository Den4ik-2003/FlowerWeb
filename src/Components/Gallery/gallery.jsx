import "./gallery.css"

export default function Gallery() {

    return (
        <div className="gallery container">
            <h1>Наші квіти у вашому домі</h1>
            <div className="imageGallery">
                <img src="./Image/place one.png" alt="Image" />
                <img src="./Image/place two.png" alt="Image" />
                <img src="./Image/place three.png" alt="Image" />
                <img src="./Image/place four.png" alt="Image" />
                <img src="./Image/place five.png" alt="Image" />
                <img src="./Image/place six.png" alt="Image" />
            </div>
        </div>
    )
}