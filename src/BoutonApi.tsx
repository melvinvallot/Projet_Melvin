import useSWR from "swr";
import { useTheme } from "./UseTheme";
//import { useButtonReducer } from "./BoutonReducer";
import { useSelector, useDispatch } from "react-redux";
import {
  handleClick,
  handleResetCount,
  startApi,
  apiSuccess,
  apiError,
} from "./store/buttonSlice";
import { openOverlay } from "./store/overlaySlice";
import BoutonApiTailwind from "./BoutonApiTailwind";

interface Photo {
  id: number;
  url: string;
  title: string;
}

type RootState = {
  button: {
    count: number;
    isClicked: boolean;
    isLoading: boolean;
    isError: boolean;
  };
};

const fetcher = (url: string) => fetch(url).then((res) => res.json());
const PHOTOS_URL = "https://jsonplaceholder.typicode.com/photos?_limit=10";
const ADD_PHOTO_URL =
  "https://i.pinimg.com/736x/26/db/a6/26dba64f5f33b8a9d13b4a32db9ac06b.jpg";

export default function BoutonApi() {
  const { theme } = useTheme();
  const dispatch = useDispatch();
  const buttonState = useSelector((state: RootState) => state.button);
  /*const {
    state,
    handleClick,
    handleResetCount,
    startApi,
    apiSuccess,
    apiError,
  } = useButtonReducer();*/

  const handleTest = (titleText: string) => {
    dispatch(
      openOverlay({
        title: "Détails de la photo",
        content: titleText,
      }),
    );
  };
  const {
    data: photos = [],
    isLoading,
    mutate,
  } = useSWR<Photo[]>(PHOTOS_URL, fetcher);

  const addPhoto = async () => {
    dispatch(handleClick());
    dispatch(startApi());
    //handleClick();
    //startApi();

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
      //apiSuccess();
      dispatch(apiSuccess());
    } catch (error) {
      console.error("Erreur lors de l'ajout de la photo :", error);
      //apiError();
      dispatch(apiError());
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
  };

  return (
    <div style={containerStyle} className="p-5 rounded-lg">
      {/*<p style={{ fontSize: "12px", opacity: 0.7 }}>Theme actif : {theme}</p>
      <p>nombre de clics : {buttonState.count}</p>*/}
      <p className="text-xs text-gray-500 mb-1">Theme actif : {theme}</p>
      <p className="text-sm font-semibold mb-4">
        nombre de clics : {buttonState.count}
      </p>

      {/*<button onClick={reloadPhotos}>API 10 photos</button>*/}
      <div className="flex flex-wrap gap-2 mb-6">
        <BoutonApiTailwind
          //type="button"
          onClick={reloadPhotos}
          //className="px-3.5 py-1.5 bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded-md text-sm font-medium text-gray-800 transition cursor-pointer"
        >
          API 10 photos
        </BoutonApiTailwind>

        {/*<button onClick={() => dispatch(handleResetCount())}>Reset Count</button>*/}
        <BoutonApiTailwind
          //type="button"
          onClick={() => dispatch(handleResetCount())}
          //className="px-3.5 py-1.5 bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded-md text-sm font-medium text-gray-800 transition cursor-pointer"
        >
          Reset Count
        </BoutonApiTailwind>

        {/*<button onClick={clearPhoto}>Clear all</button>*/}
        <BoutonApiTailwind
          //type="button"
          onClick={clearPhoto}
          //className="px-3.5 py-1.5 bg-gray-100 hover:bg-red-500 border border-gray-300 rounded-md text-sm font-medium text-gray-800 transition cursor-pointer"
        >
          Clear all
        </BoutonApiTailwind>

        <button
          type="button"
          onClick={addPhoto}
          disabled={buttonState.isClicked}
          className={`px-3.5 py-1.5 border border-gray-300 rounded-md text-sm font-medium transition cursor-pointer ${
            buttonState.isLoading
              ? "bg-red-600 text-white"
              : "bg-gray-100 hover:bg-gray-200 text-gray-800"
          } ${buttonState.isClicked ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          Add Photo
        </button>

        <button
          type="button"
          onClick={() => handleTest("Détails de l'image")}
          className="px-3.5 py-1.5 bg-black hover:bg-gray-800 text-white rounded-md text-sm font-medium shadow-sm transition cursor-pointer"
        >
          Tester l'overlay
        </button>
      </div>

      {isLoading ? (
        <p>Loading...</p>
      ) : (
        <>
          <p className="py-4 text-sm text-gray-500">
            {photos.length} photos loaded
          </p>

          <div className="grid sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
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
