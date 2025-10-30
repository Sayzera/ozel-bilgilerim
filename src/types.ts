export type ItemType = 'sifre' | 'kart';

export type SecureItem = {
  id: string;
  type: ItemType;
  title: string;
  value: string;
  extra?: string;
};


