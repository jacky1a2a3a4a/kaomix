// 複製文字到剪貼簿
export const copyText = async (value: string) => {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    return false;
  }
};

// 從剪貼簿讀取文字
export const pasteText = async () => {
  try {
    return await navigator.clipboard.readText();
  } catch {
    return null;
  }
};
