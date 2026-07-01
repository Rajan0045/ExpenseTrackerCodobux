
export const numberOfCharacters = (str, length) => {
  if (!str) {
    return;
  }
  if (str.length <= length) {
    return str;
  } else {
    return str.substring(0, length) + "...";
  }
};
