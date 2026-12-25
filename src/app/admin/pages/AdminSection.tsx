import type { AlienData } from "../lib/character.validation";
import { UploadingForm } from "./UploadingForm";

//TODO reordenar toda esta basura
const doSomething = (data:AlienData,image:File)=>{
  console.log("hacer algo. Esta es una declaración de función, no su ejecución. Se pasará como referencia y se ejecutará en el componente")
};
const AdminSection = () => {
  return (
    <section>
      <UploadingForm onSubmit={doSomething}/>
    </section>
  )
};
export default AdminSection;
