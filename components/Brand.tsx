import Image from 'next/image';

export function Brand() {
  return <span className="marca-logo"><Image src="/logo-cynador-claro.png" width={820} height={283} sizes="140px" loading="eager" alt="Cynador, agencia de marketing" /></span>;
}
