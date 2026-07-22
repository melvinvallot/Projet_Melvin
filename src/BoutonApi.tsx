import { useState, useEffect, useCallback } from "react";

interface Photo {
  id: number;
  url: string;
  title: string;
}

export default function BoutonApi() {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loading, setLoading] = useState<boolean>(false);

  /*const loadPhotos = () => {
    setLoading(true);
    fetch("https://jsonplaceholder.typicode.com/photos?_limit=10")
      .then((response) => response.json())
      .then((data: Photo[]) => setPhotos(data))
      .finally(() => setLoading(false));
  };*/

  const loadPhotos = useCallback(async () => {
    setLoading(true);
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/photos?_limit=10",
      );
      const data = (await response.json()) as Photo[];
      setPhotos(data);
    } catch (error) {
      console.error("Erreur de chargement :", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    queueMicrotask(() => {
      loadPhotos();
    });
  }, [loadPhotos]);

  const addPhoto = () => {
    fetch("https://jsonplaceholder.typicode.com/photos", {
      method: "POST",
      body: JSON.stringify({
        title: "Ma nouvelle photo",
        url: "https://via.placeholder.com/600/92c952",
        thumbnailUrl: "https://via.placeholder.com/150/92c952",
        albumId: 1,
      }),
      headers: {
        "Content-type": "application/json; charset=UTF-8",
      },
    })
      .then((response) => response.json())
      .then((newPhoto: Photo) => {
        const photoWithId = { ...newPhoto, id: photos.length + 1 };
        setPhotos([photoWithId, ...photos]);
      });
  };

  const clearPhotos = () => {
    setPhotos([]);
  };

  return (
    <div>
      <button onClick={loadPhotos}>API 10 photos</button>
      <button onClick={clearPhotos}>Clear all</button>
      <button onClick={addPhoto}>Add Photo</button>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <>
          <p>{photos.length} photos loaded</p>

          <div>
            {photos.map((photo) => (
              <div key={photo.id}>
                <img
                  src={photo.url}
                  alt={photo.title}
                  width={150}
                  onError={(e) => {
                    e.currentTarget.src =
                      "https://placehold.co/150x150?text=Image+indisponible";
                    e.currentTarget.onerror = null;
                  }}
                />
                <p>{photo.title}</p>
              </div>
            ))}
          </div>
        </>
      )}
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
