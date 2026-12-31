interface IApp {
    id?: string;
    friendlyPackageName: string;
    name: string;
    description: string;
    logo: string;
    /** Imagem da prévia do link, quando o logo não serve (as redes não mostram SVG). */
    socialImage?: string;
    AppStore: string;
    GooglePlay: string;
    MSStoreID: string;
    MoreInfoURL?: string;
    /** Links do Umami que contam o clique e levam ao site e às lojas. */
    UmamiLink?: string;
    AppStoreUmamiLink?: string;
    GooglePlayUmamiLink?: string;
    tags: string;

    backgroundColor: string;
    textColor: string;
    logoIsWhite?: boolean;
}
