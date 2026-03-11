import Image from "next/image";
import Link from "next/link";

export default function Example() {
  return (
    <section>
      <div className="bg-base-100 text-base-content">
        <div className="flex h-screen">
          <div className="m-auto text-center">
            <div>
              <Image src="/not_found.png" alt="404" width={631} height={379} />
            </div>
            <p className="mb-4 p-2 text-sm text-primary md:text-base">
              La pagina che stai cercando non esiste o è stata spostata.
            </p>
            <Link
              href="/"
              className="rounded border border-primary bg-transparent px-4 py-2 text-base-content shadow hover:border-transparent hover:bg-secondary hover:shadow-lg"
            >
              Torna alla home
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
