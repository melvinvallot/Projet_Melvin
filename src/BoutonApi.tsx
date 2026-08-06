//import { useState, useEffect, useCallback } from "react";
import useSWR from "swr";
import { useRef, useState } from "react";
import { useTheme } from "./UseTheme";
import { useButtonReducer } from "./BoutonReducer";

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
  const { theme } = useTheme();
  //const clickCountRef = useRef<number>(0);
  const buttonref = useRef<HTMLButtonElement | null>(null);
  //const [count, setCount] = useState(0);
  //const [isClicked, setIsClicked] = useState(false);
  const { state, handleClick, handleResetCount } = useButtonReducer();
  const {
    data: photos = [],
    isLoading,
    mutate,
  } = useSWR<Photo[]>(PHOTOS_URL, fetcher);

  /*const countAction = () => {
    clickCountRef.current += 1;
    console.log(`Bouton cliqué ${clickCountRef.current} fois`);
  };*/

  const addPhoto = async () => {
    handleClick();
    //dispatch({ type: "CLICK_START" });
    //setIsClicked(true);
    /*setTimeout(() => {
      //setIsClicked(false);
      dispatch({ type: "RESET_CLICK_EFFECT" });
    }, 500);*/

    //countAction();
    //setCount((prevCount) => prevCount + 1);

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

  const clearPhoto = () => {
    mutate([], false);
    //setCount(0);
    handleResetCount();
  };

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
      <p>Nombre de clics : {state.count}</p>
      <button onClick={reloadPhotos}>API 10 photos</button>
      <button onClick={clearPhoto}>Clear all</button>
      <button
        ref={buttonref}
        onClick={addPhoto}
        disabled={state.isClicked}
        style={{ background: state.isClicked ? "red" : "" }}
      >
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
