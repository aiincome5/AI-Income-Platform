import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(1, "お名前を入力してください").max(100),
  email: z.string().email("メールアドレスの形式が正しくありません"),
  password: z.string().min(8, "パスワードは8文字以上で入力してください").max(100),
  companyName: z.string().max(100).optional().or(z.literal("")),
  phone: z.string().max(30).optional().or(z.literal("")),
});

export const loginSchema = z.object({
  email: z.string().email("メールアドレスの形式が正しくありません"),
  password: z.string().min(1, "パスワードを入力してください"),
});

export const profileSchema = z.object({
  name: z.string().min(1).max(100),
  companyName: z.string().max(100).optional().or(z.literal("")),
  phone: z.string().max(30).optional().or(z.literal("")),
});

export const SOIL_TYPES = [
  { value: "AKATSUCHI", label: "赤土" },
  { value: "MASATSUCHI", label: "真砂土" },
  { value: "NENDO", label: "粘土" },
  { value: "ISHIMAJIRI", label: "石混じり" },
  { value: "OTHER", label: "その他" },
] as const;

export const soilTypeLabel = (value: string) =>
  SOIL_TYPES.find((s) => s.value === value)?.label ?? value;

export const OKINAWA_MUNICIPALITIES = [
  "那覇市", "宜野湾市", "石垣市", "浦添市", "名護市", "糸満市", "沖縄市",
  "豊見城市", "うるま市", "宮古島市", "南城市",
  "国頭村", "大宜味村", "東村", "今帰仁村", "本部町", "恩納村", "宜野座村",
  "金武町", "伊江村", "読谷村", "嘉手納町", "北谷町", "北中城村", "中城村",
  "西原町", "与那原町", "南風原町", "渡嘉敷村", "座間味村", "粟国村", "渡名喜村",
  "南大東村", "北大東村", "伊平屋村", "伊是名村", "久米島町", "八重瀬町",
  "多良間村", "竹富町", "与那国町",
] as const;

export const listingSchema = z.object({
  title: z.string().min(1, "タイトルを入力してください").max(100),
  address: z.string().min(1, "現場住所を入力してください").max(200),
  lat: z.number().nullable().optional(),
  lng: z.number().nullable().optional(),
  municipality: z.string().max(20).optional().or(z.literal("")),
  quantity: z.number({ error: "数量を入力してください" }).positive("0より大きい数量を入力してください"),
  soilType: z.enum(["AKATSUCHI", "MASATSUCHI", "NENDO", "ISHIMAJIRI", "OTHER"]),
  memo: z.string().max(2000).optional().or(z.literal("")),
  deadline: z.string().optional().or(z.literal("")),
  photoUrls: z.array(z.string()).max(10, "写真は最大10枚までです").optional(),
});

export const messageSchema = z.object({
  content: z.string().max(2000).optional(),
  imageUrl: z.string().optional(),
});

export const reportSchema = z.object({
  reason: z.string().min(1, "通報理由を入力してください").max(500),
});

export const contactSchema = z.object({
  name: z.string().min(1, "お名前を入力してください").max(100),
  email: z.string().email("メールアドレスの形式が正しくありません"),
  category: z.string().min(1, "お問い合わせ種別を選択してください"),
  message: z.string().min(1, "お問い合わせ内容を入力してください").max(2000),
});
