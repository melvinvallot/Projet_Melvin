import { useState } from "react";

interface Photo {
  id: number;
  url: string;
  title: string;
}

export default function BoutonApi() {
  const [photos, setPhotos] = useState<Photo[]>([]);

  const loadPhotos = () => {
    fetch("https://jsonplaceholder.typicode.com/photos?_limit=10")
      .then((response) => response.json())
      .then((data: Photo[]) => setPhotos(data));
  };

  return (
    <div>
      <button onClick={loadPhotos}>API</button>

      <div>
        {photos.map((photo) => (
          <div key={photo.id}>
            <img src={photo.url} alt={photo.title} />
            <p>{photo.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/*import { useState } from "react";

export default function BoutonApi() {
  const [photos, setPhotos] = useState([]);

  const chargerPhotos = () => {
    fetch("https://jsonplaceholder.typicode.com/photos?_limit=10")
      .then((response) => response.json())
      .then((data) => setPhotos(data));
  };

  return (
    <div>
      <button onClick={chargerPhotos}>API</button>

      <div>
        {photos.map((photo) => (
          <div key={photo.id}>
            <img src={photo.thumbnailUrl} alt={photo.title} />
            <p>{photo.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}*/
