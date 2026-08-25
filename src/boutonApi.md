//import { useState, useEffect, useCallback } from "react";
//import { useRef, useState } from "react";
import useSWR from "swr";
import { useTheme } from "./UseTheme";
import { useButtonReducer } from "./BoutonReducer";
import { useSelector, useDispatch } from "react-redux";
import {
  handleClick,
  handleResetCount,
  startApi,
  apiSuccess,
  apiError,
} from "./store/buttonSliceApi";

interface Photo {
  id: number;
  url: string;
  title: string;
}

type RootState = {
  count: number;
  isClicked: boolean;
  isLoading: boolean;
  isError: boolean;
};

const fetcher = (url: string) => fetch(url).then((res) => res.json());
const PHOTOS_URL = "https://jsonplaceholder.typicode.com/photos?_limit=10";
const ADD_PHOTO_URL =
  "https://i.pinimg.com/736x/26/db/a6/26dba64f5f33b8a9d13b4a32db9ac06b.jpg";

export default function BoutonApi() {
  const {
    state,
    handleClick,
    handleResetCount,
    startApi,
    apiSuccess,
    apiError,
  } = useButtonReducer();
  const { theme } = useTheme();

  const {
    data: photos = [],
    isLoading,
    mutate,
  } = useSWR<Photo[]>(PHOTOS_URL, fetcher);

  const addPhoto = async () => {
    handleClick();
    startApi();

    try {
      const reponse = await fetch(
        "https://jsonplaceholder.typicode.com/photos",
        {
          method: "POST",
          body: JSON.stringify({
            title: "Ma nouvelle photo",
            url: ADD_PHOTO_URL,
            albumId: 1,
          }),
          headers: {
            "Content-type": "application/json; charset=UTF-8",
          },
        },
      );
      if (!reponse.ok) {
        throw new Error("Erreur lors de l'ajout de ma photo");
      }

      const newPhoto = (await reponse.json()) as Photo;

      const PHOTO_WITH_DIFFERENT_ID = {
        ...newPhoto,
        id: Date.now(),
        url: ADD_PHOTO_URL,
      };

      mutate(
        (currentPhotos = []) => [PHOTO_WITH_DIFFERENT_ID, ...currentPhotos],
        false,
      );
      apiSuccess();
    } catch (error) {
      console.error("Erreur lors de l'ajout de la photo :", error);
      apiError();
    }
  };

  const clearPhoto = () => {
    mutate([], false);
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
      <p style={{ fontSize: "12px", opacity: 0.7 }}>Theme actif : {theme}</p>
      <p>nombre de clics : {state.count}</p>

      <button onClick={reloadPhotos}>API 10 photos</button>
      <button onClick={handleResetCount}>Reset Count</button>
      <button onClick={clearPhoto}>Clear all</button>
      <button
        onClick={addPhoto}
        disabled={state.isClicked}
        style={{ backgroundColor: state.isLoading ? "red" : "" }}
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
                  src={ADD_PHOTO_URL}
                  alt={photo.title}
                  width={150}
                  referrerPolicy="no-referrer"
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

/*cicd 
integration continue
livraison continue



feature flip



lier au cicle de vie de react 
reutiliser du code a plusieurs endroits
composant et hooks


*/
