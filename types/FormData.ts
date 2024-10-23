// form data type for displaying form cards
export interface FormData {
  id: string;
  key: string;
  data: {
    key: string;
    title: string;
    author: string;
    timestamp: string;
  };
}
