//import { useState, useEffect, useCallback } from "react";
import useSWR from "swr";
import { useRef, useState } from "react";
import { useTheme } from "./UseTheme";

interface Photo {
  id: number;
  url: string;
  title: string;
  thumbnailUrl?: string;
  albumId?: number;
}

const fetcher = (url: string) => fetch(url).then((res) => res.json());
const PHOTOS_URL = "https://jsonplaceholder.typicode.com/photos?_limit=10";

export default function BoutonApi() {
  //const context = useContext(ThemeContext);
  const { theme } = useTheme();
  //const theme = typeof context === "object" ? context.theme : context;
  const clickCountRef = useRef<number>(0);
  const buttonref = useRef<HTMLButtonElement | null>(null);
  const [count, setCount] = useState(0);
  //const [photos, setPhotos] = useState<Photo[]>([]);
  //const [loading, setLoading] = useState<boolean>(false);
  const {
    data: photos = [],
    isLoading,
    mutate,
  } = useSWR<Photo[]>(PHOTOS_URL, fetcher);
  /*const loadPhotos = () => {
    setLoading(true);
    fetch("https://jsonplaceholder.typicode.com/photos?_limit=10")
      .then((response) => response.json())
      .then((data: Photo[]) => setPhotos(data))
      .finally(() => setLoading(false));
  };*/
  /*const loadPhotos = () => {
    const fetchPhotos = async () => {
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
    };
    fetchPhotos();
  };*/

  const countAction = () => {
    clickCountRef.current += 1;
    console.log(`Bouton cliqué ${clickCountRef.current} fois`);
  };
  /*
  useEffect(() => {
    loadPhotos();
  }, []);
  */
  const addPhoto = async () => {
    if (buttonref.current) {
      buttonref.current.style.background = "red";
    }
    setTimeout(() => {
      if (buttonref.current) {
        buttonref.current.style.background = "";
      }
    }, 500);

    countAction();
    setCount((prevCount) => prevCount + 1);

    try {
      const reponse = await fetch(
        "https://jsonplaceholder.typicode.com/photos",
        {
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
        },
      );

      const newPhoto = (await reponse.json()) as Photo;
      mutate((currentPhotos = []) => [newPhoto, ...currentPhotos], false);
    } catch (error) {
      console.error("Erreur lors de l'ajout de la photo :", error);
    }
  };
  //.then((response) => response.json())
  //.then((newPhoto: Photo) => {
  //  const photoWithId = { ...newPhoto, id: photos.length + 1 };
  //  setPhotos([photoWithId, ...photos]);
  //});
  const clearPhoto = () => {
    mutate([], false);
  };
  //const clearPhotos = () => {
  //  setPhotos([]);
  //};
  const reloadPhotos = () => {
    mutate();
  };

  const containerStyle = {
    backgroundColor: theme === "dark" ? "#1a1a1a" : "#ffffff",
    color: theme === "dark" ? "#ffffff" : "#000000",
    padding: "20px",
    borderRadius: "8px",
  };

  return (
    <div style={containerStyle}>
      <p style={{ fontSize: "12px", opacity: 0.7 }}>Theme actif : {theme}</p>
      <button onClick={reloadPhotos}>API 10 photos</button>
      <button onClick={clearPhoto}>Clear all</button>
      <button ref={buttonref} onClick={addPhoto}>
        Add Photo
      </button>

      {isLoading ? (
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

/*cicd 
integration continue
livraison continue



feature flip



lier au cicle de vie de react 
reutiliser du code a plusieurs endroits
composant et hooks


*/

/* 
react.memo
*/
