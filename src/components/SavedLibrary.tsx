"use client";

// Components
import SavedList from "@/components/SavedList";

// Hooks
import { useStoredList } from "@/hooks/use-stored-list";

// Utils & Configs
import { STORAGE_KEYS } from "@/lib/storage";

// Types
import type { Dictionary } from "@/i18n/get-dictionary";

type SavedLibraryProps = {
  dictionary: Dictionary;
};

// 收藏頁：讀取本機實驗成果
const SavedLibrary = (props: SavedLibraryProps) => {
  const [favorites, setFavorites] = useStoredList(STORAGE_KEYS.favorites);

  // 從收藏夾移除一筆
  const handleRemoveFavorite = (text: string) => {
    setFavorites(favorites.filter((item) => item !== text));
  };

  return (
    <main className="flex flex-col gap-4">
      <h1 className="sr-only">{props.dictionary.saved.title}</h1>
      <SavedList
        dictionary={props.dictionary}
        title={props.dictionary.saved.favorites}
        empty={props.dictionary.saved.empty}
        items={favorites}
        onRemove={handleRemoveFavorite}
      />
    </main>
  );
};

export default SavedLibrary;
