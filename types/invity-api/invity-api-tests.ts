import {
    BuyCryptoPaymentMethod,
    BuyListResponse,
    BuyProviderInfo,
    BuyTrade,
    BuyTradeQuoteRequest,
    ConfirmExchangeTradeRequest,
    CreateTradeSignatureRequestExchange,
    CreateTradeSignatureRequestSell,
    CryptoId,
    DomainEntity,
    ExchangeProviderInfo,
    ExchangeTrade,
    ExchangeTradeQuoteRequest,
    ExchangeTradeSigned,
    InfoResponse,
    SellCryptoPaymentMethod,
    SellFiatTrade,
    SellFiatTradeSigned,
    SellListResponse,
    SellProviderInfo,
    TxKind,
    WatchBuyTradeResponse,
    WatchExchangeTradeResponse,
    WatchSellTradeResponse,
} from "invity-api";

const bt: BuyTrade = {
    paymentMethodName: "TestPay",
    tags: ["noExternalAddress"],
};

const bqt: BuyTradeQuoteRequest = {
    wantCrypto: true,
    fiatAmount: 1000,
    fiatStringAmount: "1000",
    cryptoAmount: 0.3,
    cryptoStringAmount: "0.3",
    receiveAddress: "receiveAddress",
    receiveCurrency: "bitcoin" as CryptoId,
    fiatCurrency: "USD",
};

const et: ExchangeTrade = {
    send: "bitcoin" as CryptoId,
    receive: "ethereum" as CryptoId,
    refundAddress: "refundAddress",
    quoteId: "123",
    signData: {
        type: "eip712-typed-data",
        data: {},
    },
    status: "SIGN_DATA",
    error: "Invalid currency: unknowncoin not found",
    errorDetails: {
        origin: "partner",
        externalCode: "-32602",
        message: "Invalid currency: unknowncoin not found",
        code: "invalid_pair",
        pair: {
            send: "unknowncoin",
            receive: "ethereum",
        },
    },
};

const ets: ExchangeTradeSigned = {
    ...et,
    tradeSignature: "signature",
};

const txKind: TxKind = "simpleTransfer";

const dexEt: ExchangeTrade = {
    send: "ethereum" as CryptoId,
    receive: "bitcoin" as CryptoId,
    status: "CONFIRM",
    isDex: true,
    txKind: "contractCall",
    provider: "THORCHAIN",
    quoteSignature: "quoteSignature",
    approvalNetworkFee: { amount: "0.0001" },
    swapNetworkFee: {
        amount: "0.00042",
        gasLimit: "21000",
        gasPrice: "20000000000",
    },
    dexTx: {
        from: "0xfrom",
        to: "0xto",
        value: "0x",
    },
    partialFill: {
        receive: "bitcoin" as CryptoId,
        receiveStringAmount: "0.001",
    },
    rates: {
        sendUsd: 1,
        receiveUsd: 1,
        sendBtc: 1,
        receiveBtc: 1,
    },
};

const sft: SellFiatTrade = {
    paymentMethodName: "Test",
    destinationPaymentExtraIdDescription: {
        description: "",
        name: "",
        required: true,
        type: "number",
    },
};

const sfts: SellFiatTradeSigned = {
    ...sft,
    tradeSignature: "signature",
};

const wstr: WatchSellTradeResponse = {
    cryptoStringAmount: "",
    fiatStringAmount: "",
    fiatCurrency: "EUR",
};

const wbtr: WatchBuyTradeResponse = {
    status: "SUBMITTED",
    fiatStringAmount: "100",
    fiatCurrency: "EUR",
    receiveStringAmount: "0.001",
    rate: 100000,
    paymentMethod: "vietqr",
    paymentMethodName: "VietQR",
};

const wetr: WatchExchangeTradeResponse = {
    status: "CONVERTING",
    sendStringAmount: "0.1",
    receiveStringAmount: "0.2",
    quoteSignature: "quoteSignature",
    partialFill: {
        receive: "bitcoin" as CryptoId,
        receiveStringAmount: "0.001",
    },
};

const wetrErr: WatchExchangeTradeResponse = {
    error: "Invalid method",
    errorDetails: {
        origin: "partner",
        externalCode: "-32601",
        message: "Invalid method",
        code: "unknown",
    },
};

const providerInfo: BuyProviderInfo = {
    companyName: "Invity",
    brandName: "UAB Invity Finance",
    isActive: true,
    logo: "logo.svg",
    name: "invity",
    tradedCoins: [],
    tradedFiatCurrencies: [],
    supportedCountries: [],
    supportedSubdivisions: {},
    disabledSubdivisions: {},
    paymentMethods: [],
    statusUrl: "https://test-finance.invity.io/#status/{{paymentId}}",
    supportUrl: "",
    termsUrl: "https://invity.io/terms-of-use-invity-finance",
};

const infoResponse: InfoResponse = {
    platforms: {
        ethereum: {
            id: "ethereum",
            name: "Ethereum",
            nativeCoinSymbol: "eth",
        },
    },
    coins: {
        bitcoin: {
            name: "",
            symbol: "",
            coingeckoId: "",
            services: {
                buy: true,
                sell: true,
                exchange: true,
            },
        },
    },
    config: {
        btcSwapComposeTemplate: {
            extraOutputs: [
                {
                    type: "opreturn",
                    dataHex: "0123456789abcdef",
                },
                { type: "payment", amount: { kind: "percent", value: 2 } },
                { type: "payment", amount: { kind: "percent", value: 2 } },
            ],
        },
    },
};

const exchangeProviderInfo: ExchangeProviderInfo = {
    name: "example",
    companyName: "Example",
    logo: "example-icon.jpg",
    isActive: true,
    isFixedRate: false,
    isDex: true,
    buyTickers: ["bitcoin", "ethereum"] as CryptoId[],
    sellTickers: ["bitcoin", "ethereum"] as CryptoId[],
    addressFormats: {
        format: "legacy",
    },
    statusUrl: "https://example.com/txs/{{orderId}}",
    kycUrl: "https://example.com/faq#kyc",
    supportUrl: "https://support.example.com",
    termsUrl: "https://example.com/legal/terms-of-use",
    kycPolicy: "KYC is required...",
    kycPolicyType: "KYC-norefund",
    isRefundRequired: false,
};

const sellProviderInfo: SellProviderInfo = {
    name: "example",
    companyName: "Example",
    logo: "example-icon.jpg",
    type: "Fiat",
    isActive: true,
    tradedCoins: ["bitcoin", "ethereum"] as CryptoId[],
    tradedFiatCurrencies: ["USD"],
    supportedCountries: ["US"],
    supportedSubdivisions: { "US": ["WA"] },
    disabledSubdivisions: {},
    statusUrl: "https://example.com/txs/{{orderId}}",
    supportUrl: " https://support.example.com",
    termsUrl: "https://example.com/legal/terms-of-use",
    flow: "PAYMENT_GATE",
    isRefundAddressRequired: false,
    lockSendAmount: false,
};

const sellSignatureRequest: CreateTradeSignatureRequestSell = {
    type: "sell",
    id: "123",
    nonce: "nonce",
    outputs: [
        {
            address: "address",
            amount: "1000",
        },
    ],
    memoText: "memo",
    sendSlip44: 0,
};

const exchangeSignatureRequest: CreateTradeSignatureRequestExchange = {
    type: "exchange",
    id: "123",
    nonce: "nonce",
    outputs: [
        {
            address: "address",
            amount: "1000",
        },
    ],
    sendSlip44: 0,
    receiveSlip44: 2,
};

const exchangeTradeRequest: ConfirmExchangeTradeRequest = {
    trade: et,
    receiveAddress: "receiveAddress",
    refundAddress: "refundAddress",
    approvalFlow: true,
};

const exchangeTradeQuoteRequest: ExchangeTradeQuoteRequest = {
    send: "bitcoin" as CryptoId,
    receive: "ethereum" as CryptoId,
    sendStringAmount: "0.1",
    fromAddress: "fromAddress",
    receiveAddress: "receiveAddress",
    bridgeSpeed: "standard",
};

const buyListResponse: BuyListResponse = {
    country: "US",
    subdivision: "WA",
    suggestedFiatCurrency: "USD",
    providers: [providerInfo],
    defaultAmountsOfFiatCurrencies: {
        usd: 1,
        eur: 1,
        gbp: 1,
        aed: 1,
        ars: 1,
        aud: 1,
        bdt: 1,
        brl: 1,
        cad: 1,
        chf: 1,
        clp: 1,
        cny: 1,
        czk: 1,
        dkk: 1,
        hkd: 1,
        huf: 1,
        idr: 1,
        ils: 1,
        inr: 1,
        jpy: 1,
        krw: 1,
        kwd: 1,
        lkr: 1,
        mxn: 1,
        myr: 1,
        nok: 1,
        nzd: 1,
        php: 1,
        pln: 1,
        rub: 1,
        sar: 1,
        sek: 1,
        sgd: 1,
        thb: 1,
        try: 1,
        twd: 1,
        vnd: 1,
        zar: 1,
        amd: 1,
        azn: 1,
        bgn: 1,
        bhd: 1,
        cop: 1,
        crc: 1,
        dop: 1,
        dzd: 1,
        egp: 1,
        gel: 1,
        ghs: 1,
        isk: 1,
        jod: 1,
        kes: 1,
        kzt: 1,
        mad: 1,
        ngn: 1,
        omr: 1,
        pen: 1,
        qar: 1,
        ron: 1,
        tnd: 1,
        tzs: 1,
        uah: 1,
        ugx: 1,
        uyu: 1,
        xaf: 1,
        xof: 1,
    },
};

const sellListResponse: SellListResponse = {
    country: "US",
    subdivision: "WA",
    suggestedFiatCurrency: "USD",
    providers: [sellProviderInfo],
};

const buyPaymentMethod: BuyCryptoPaymentMethod = "blik";

const sellPaymentMethod: SellCryptoPaymentMethod = "pix";

const entity: DomainEntity = "partner";
