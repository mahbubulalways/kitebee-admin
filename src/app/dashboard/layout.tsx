import PrivateLayout from "@/components/PrivateLayout/Privatelayout";
import { TChildren } from "@/components/types/root";

export default function layout({ children }: TChildren) {
  return <PrivateLayout>{children}</PrivateLayout>;
}
