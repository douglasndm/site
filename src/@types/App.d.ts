interface IApp {
    id?: string;
    friendlyPackageName: string;
    name: string;
    description: string;
    logo: string;
    AppStore: string;
    GooglePlay: string;
    MSStoreID: string;
    MoreInfoURL?: string;
    UmamiLink?: string;
    tags: string;

    backgroundColor: string;
    textColor: string;
    logoIsWhite?: boolean;
}
