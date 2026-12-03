// common types
export const __brand: unique symbol;
export type Brand<T, B> = T & { [__brand]: B };

export interface StringMap {
    [key: string]: string;
}

export interface BankAccount {
    bankAccount: string;
    bic?: string | undefined;
    holder: string;
    verified: boolean;
}

export interface FormResponse {
    form?:
        | {
            formMethod: "GET" | "POST" | "IFRAME";
            formAction: string;
            formTarget?: "_blank" | "_self" | undefined;
            fields: StringMap;
        }
        | undefined;
    error?: string | undefined;
}

export type CryptoId = Brand<string, "CryptoId">;

export const FIAT_CURRENCIES: readonly [
    "aed",
    "amd",
    "ars",
    "aud",
    "azn",
    "bdt",
    "bgn",
    "bhd",
    "brl",
    "cad",
    "chf",
    "clp",
    "cny",
    "cop",
    "crc",
    "czk",
    "dkk",
    "dop",
    "dzd",
    "egp",
    "eur",
    "gbp",
    "gel",
    "ghs",
    "hkd",
    "huf",
    "idr",
    "ils",
    "inr",
    "isk",
    "jod",
    "jpy",
    "kes",
    "krw",
    "kwd",
    "kzt",
    "lkr",
    "mad",
    "mxn",
    "myr",
    "ngn",
    "nok",
    "nzd",
    "omr",
    "pen",
    "php",
    "pln",
    "qar",
    "ron",
    "rub",
    "sar",
    "sek",
    "sgd",
    "thb",
    "tnd",
    "try",
    "twd",
    "tzs",
    "uah",
    "ugx",
    "usd",
    "uyu",
    "vnd",
    "xaf",
    "xof",
    "zar",
];
export type FiatCurrencyCode = (typeof FIAT_CURRENCIES)[number];

export type FiatCurrenciesProps = Record<FiatCurrencyCode, number>;

export interface ClientVersion {
    client: string;
    version: string;
}

export interface Subdivisions {
    [country: string]: string[];
}

export interface ProviderMetadata {
    name: string; // unique internal name, e.g. "changenow"
    companyName: string; // name visible to clients, e.g. "ChangeNow"
    logo: string; // logo image filename, e.g. "changenow-icon.jpg"
    isActive: boolean;
    isDisabled?: boolean;
    disabledCurrencies?: string[]; // ['BTC', 'USD']
    supportedCountries?: string[]; // ['CZ', 'NL']
    disabledCountries?: string[];
    supportUrl?: string; // https://www.simplex.com/support/
    statusUrl?: string; // https://payment-status.simplex.com/api/v1/user/payments?uuid={{paymentId}}
    termsUrl?: string; // https://www.simplex.com/terms-of-use/payment-terms
    disabledClientVersions?: ClientVersion[];
}

export interface BuySellProviderMetadata extends ProviderMetadata {
    supportedCountries: string[]; // ['AT', 'BE']
    supportedSubdivisions: Subdivisions; // { 'US': ['AL', 'NY', 'WA'] }
    tradedCoins: CryptoId[]; // ['BTC', 'BCH', 'LTC', 'XRP', 'ETH', 'bitcoin', 'ethereum', 'litecoin', 'ethereum--0xdac17f958d2ee523a2206206994597c13d831ec7']
    disabledSubdivisions?: Subdivisions;
}

export interface TradeRates {
    sendUsd: number;
    receiveUsd: number;
    sendBtc: number;
    receiveBtc: number;
}

export interface TradeCommon {
    statusUrl?: string | null; // URL with ID assigned to the trade by the provider to check status; if null, do not show any status url
    rates?: TradeRates | undefined; // USD/BTC rates snapshot for send/receive legs; refreshed when amounts change
}

export type DomainEntity =
    | "partner"
    | "country"
    | "subdivision"
    | "token"
    | "payment-method"
    | "client-restriction"
    | "network"
    | "info-note"
    | "experiment"
    | "otc-link"
    | "staff"
    | "app"
    | "service"
    | "version";

export const ERROR_CODES: readonly [
    "unavailable",
    "invalid_address",
    "invalid_amount",
    "invalid_input",
    "invalid_pair",
    "invalid_response",
    "no_response",
    "trade_not_found",
    "trade_expired",
    "trade_failed",
    "trade_refunded",
    "trade_is_not_possible",
    "unknown",
];
export type ErrorCode = (typeof ERROR_CODES)[number];

export const ERROR_ORIGINS: readonly ["internal", "external", "partner"];
export type ErrorOrigin = (typeof ERROR_ORIGINS)[number];

export type TradeErrorDetailsMap = {
    [C in ErrorCode]: C extends "unavailable"
        ? { code: C; entity?: { type: DomainEntity; value: string }; reason?: string }
        : C extends "invalid_address" ? { code: C; address?: { key: string; value?: string } }
        : C extends "invalid_amount" ? { code: C; amount?: { key: string; value: string; min?: string; max?: string } }
        : C extends "invalid_input" ? { code: C; inputs?: string[] }
        : C extends "invalid_pair" ? { code: C; pair?: { send: string; receive: string } }
        : C extends "invalid_response" ? { code: C; errors?: string[] }
        : C extends "no_response" ? { code: C }
        : C extends "trade_not_found" ? { code: C; id?: string }
        : C extends "trade_expired" | "trade_failed" | "trade_refunded" ? { code: C; orderId?: string }
        : { code: C };
};
export interface TradeErrorDetailsBase {
    origin: ErrorOrigin; // who trade error conceptually belongs to
    externalCode?: string;
    message?: string;
}
export type TradeErrorCodeSpecificData = TradeErrorDetailsMap[ErrorCode];
export type TradeErrorDetails = TradeErrorDetailsBase & TradeErrorCodeSpecificData;

export interface TradeError {
    error: string; // formatted error message
    errorDetails?: TradeErrorDetails;
}

// buy types

export type BuyTradeFinalStatus =
    | "SUCCESS" // receive tx was created, waiting for receive tx to be mined
    | "ERROR" // the transaction was blocked, the customer will be contacted by email
    | "BLOCKED"; // something went wrong during or after confirmTrade

export type BuyTradeStatus =
    | "LOGIN_REQUEST" // request to login to the partner's site
    | "REQUESTING" // sending request to the partner
    | "SUBMITTED" // request was submitted to the partner
    | "APPROVAL_PENDING" // pending approval
    | "WAITING_FOR_USER" // requiring user's action
    | BuyTradeFinalStatus;

export type BuyCryptoPaymentMethod =
    | "bancontact"
    | "eps"
    | "bankTransfer"
    | "creditCard"
    | "debitCard"
    | "giropay"
    | "iDeal"
    | "sofort"
    | "bpay"
    | "auspost"
    | "poli"
    | "dcinterac"
    | "applePay"
    | "googlePay"
    | "paynow"
    | "fps"
    | "promptpay"
    | "instapay"
    | "upi"
    | "gojekid"
    | "viettelpay"
    | "duitnow"
    | "payid"
    | "toss"
    | "sepa"
    | "trustly"
    | "astropay"
    | "skrill"
    | "neteller"
    | "ach"
    | "instantAch"
    | "revolutPay"
    | "pix"
    | "paypal"
    | "mpesa"
    | "spei"
    | "fpx"
    | "grapPay"
    | "shopeePay"
    | "touchNGo"
    | "boost"
    | "qrph"
    | "qrphGCash"
    | "qrphMaya"
    | "qrphPesonet"
    | "qrphGrabPay"
    | "qrphInstaPay"
    | "fasterPayment"
    | "openBanking"
    | "khipu"
    | "pse"
    | "flutterwave"
    | "venmo"
    | "multibanco"
    | "klarna"
    | "blik"
    | "vietqr";

export type BuyTradeTag =
    | "renewed"
    | "alternativeCurrency"
    | "bestRate"
    | "favorite"
    | "wantCrypto"
    | "widget"
    | "noExternalAddress";

export interface BuyProviderInfo extends BuySellProviderMetadata {
    tradedFiatCurrencies: string[]; // ['EUR', 'USD']
    paymentMethods: BuyCryptoPaymentMethod[];
    disabledPaymentMethods?: BuyCryptoPaymentMethod[];
    brandName?: string; // Invity
    pendingTimeoutSeconds?: number; // time until a SUBMITTED transaction automatically changes to APPROVAL_PENDING, null means it does not change
}

export interface BuyListResponse {
    country: string;
    subdivision?: string;
    suggestedFiatCurrency?: string | undefined; // optional field, fiat currency based on user's IP
    providers: BuyProviderInfo[];
    defaultAmountsOfFiatCurrencies: FiatCurrenciesProps;
}

export interface BuyTradeQuoteRequest {
    wantCrypto: boolean; // true for cryptoAmount, false for fiatAmount
    fiatAmount?: number | undefined; // 1000 - will pay fiat amount - DEPRECATED, used only for TREZOR
    fiatStringAmount?: string | undefined; // 1000 - will pay fiat amount
    cryptoAmount?: number | undefined; // 0.3 - requested amount in crypto currency - DEPRECATED, used only for TREZOR
    cryptoStringAmount?: string | undefined; // 0.3 - requested amount in crypto currency
    fiatCurrency: string; // USD
    receiveCurrency: CryptoId; // bitcoin
    country?: string | undefined;
    subdivision?: string | undefined;
    paymentMethod?: BuyCryptoPaymentMethod | undefined;
    receiveAddress?: string;
}

export type BuyTradeQuoteResponse = BuyTrade[];

export interface BuyTrade extends TradeCommon {
    fiatAmount?: number | undefined; // 1000 - DEPRECATED, used only for TREZOR
    fiatStringAmount?: string | undefined; // 1000 - will pay fiat amount
    fiatCurrency?: string | undefined; // EUR
    receiveCurrency?: CryptoId | undefined; // bitcoin
    receiveAmount?: number | undefined; // 0.12345 - DEPRECATED, used only for TREZOR
    receiveStringAmount?: string | undefined; // 0.12345
    receiveAddress?: string | undefined; // users address for receive tx
    receiveAddressExtraId?: string | undefined; // Extra ID for receive tx to exchange for networks that require it (destinationTag)
    rate?: number | undefined; // 100
    quoteId?: string | undefined; // ID of the quote assigned by exchange
    orderId?: string | undefined; // ID of the order assigned by us
    paymentId?: string | undefined; // ID of the payment assigned by us or by partner
    originalPaymentId?: string | undefined; // ID of the payment assigned by us and later changed by the partner
    status?: BuyTradeStatus | undefined; // state of trade after confirmTrade
    error?: string | undefined; // something went wrong after confirmTrade
    receiveTxHash?: string | undefined; // hash of tx from exchange to user
    exchange?: string | undefined; // which exchange this trade belongs to, used for discrimination in ExchangeService
    validUntil?: string | undefined; // timestamp in ISO format of offer validity
    cid?: string | undefined; // google clientID
    minFiat?: number | undefined;
    maxFiat?: number | undefined;
    minCrypto?: number | undefined;
    maxCrypto?: number | undefined;
    paymentMethod?: BuyCryptoPaymentMethod | undefined;
    paymentMethodName?: string | undefined;
    infoNote?: string | undefined;
    country?: string | undefined; // CZ
    wantCrypto?: boolean | undefined;
    tags?: BuyTradeTag[] | undefined;
    partnerData?: string | undefined; // arbitrary data specific for the partner
    partnerData2?: string | undefined; // arbitrary data specific for the partner
    id?: string | undefined; // internal DB id
    // locally used data types
    tradeForm?: BuyTradeFormResponse | undefined;
}

export interface BuyTradeRequest {
    /**
     * The trade object
     */
    trade: BuyTrade;
    /**
     * URL where to return after the trade is done
     */
    returnUrl: string;
}

export interface BuyTradeResponse {
    trade: BuyTrade;
    tradeForm?: BuyTradeFormResponse | undefined;
    requestTradeErrorType?: "QUOTE_TIMEOUT" | "UNKNOWN" | undefined;
    newQuote?: BuyTrade | undefined;
}

export type BuyTradeFormResponse = FormResponse;

export interface WatchBuyTradeResponse {
    status?: BuyTradeStatus | undefined; // state of trade after confirmTrade
    error?: string | undefined; // something went wrong after confirmTrade
    fiatStringAmount?: string | undefined; // updated fiat amount from provider
    fiatCurrency?: string | undefined; // updated fiat currency from provider
    receiveStringAmount?: string | undefined; // updated crypto receive amount from provider
    rate?: number | undefined; // updated exchange rate from provider
    paymentMethod?: BuyCryptoPaymentMethod | undefined; // updated payment method from provider
    paymentMethodName?: string | undefined; // updated payment method display name from provider
}

// exchange types

export type ExchangeTradeFinalStatus =
    | "SUCCESS" // receive tx was created, waiting for receive tx to be mined
    | "ERROR" // something went wrong during or after confirmTrade
    | "KYC"; // Trade is subject to KYC/AML

export type ExchangeTradeStatus =
    | "LOADING" // fetching address from exchange
    | "CONFIRM" // waiting for user confirmation on TREZOR
    | "SENDING" // send tx was created, waiting for send tx to be sent
    | "CONFIRMING" // send tx was sent, waiting for tx to be mined (not used for Trezor Wallet)
    | "CONVERTING" // send tx was mined, money is on exchange, receive tx not yet created
    | "APPROVAL_REQ" // it is necessary to perform APPROVAL transaction for DEX
    | "APPROVAL_PENDING" // waiting for DEX approval tx to be confirmed
    | "SIGN_DATA" // it is necessary to sign data for DEX
    | ExchangeTradeFinalStatus;

export type ExchangeFee =
    | number // actual fee amount in 'receive' currency
    | "INCLUDED" // exchange won't tell, but receiveAmount and rate already include it
    | "UNKNOWN"; // exchange won't tell, receiveAmount and rate don't include it

export type ExchangeMaximum =
    | number // actual maximum amount in 'send' currency
    | "NONE"; // exchange does not have a maximum trade size

export type ExchangeTradeTag = "renewed" | "bestRate" | "favorite" | "kyc" | "widget" | "noExternalAddress";
export type ExchangeKYCType = "KYC-required" | "KYC-norefund" | "KYC-yesrefund" | "noKYC" | "DEX";

export interface ExchangeProviderInfo extends ProviderMetadata {
    isFixedRate: boolean;
    isDex: boolean;
    buyTickers: CryptoId[];
    sellTickers: CryptoId[];
    addressFormats: StringMap;
    kycUrl?: string; // https://changenow.io/faq#kyc
    supportUrl: string; // https://support.changenow.io
    // TODO region of operation
    kycPolicy?: string;
    kycPolicyType: ExchangeKYCType;
    isRefundRequired?: boolean;
}

export type ExchangeListResponse = ExchangeProviderInfo[];

export type DexApprovalType =
    | "MINIMAL" // MINIMAL (default) is the lowest necessary to swap sendStringAmount
    | "INFINITE" // approves infinite amount
    | "ZERO" // resets approval
    | "PRESET"; // PRESET takes value from approvalStringAmount

export type TxKind = "simpleTransfer" | "transferWithMemo" | "contractCall";

export interface PartialFill {
    receive: CryptoId;
    receiveStringAmount: string;
}

export interface NetworkFee {
    amount: string; // estimated fee in send chain native coin (e.g. "0.00042")
    gasLimit?: string; // suggested gas limit in gas units (EVM only)
    gasPrice?: string; // gas price in wei (EVM only)
}

export type ExchangeTrade = TradeCommon & Partial<TradeError> & {
    send?: CryptoId | undefined; // bitcoin

    sendStringAmount?: string | undefined; // "0.01"
    sendAddress?: string | undefined; // exchange address for send tx
    receive?: CryptoId | undefined; // litecoin

    receiveStringAmount?: string | undefined; // "0.01"
    /** User`s crypto address where tx should be refunded */
    refundAddress?: string;
    fromAddress?: string | undefined; // user's address from which the tx is sent - used in DEX
    receiveAddress?: string | undefined; // user's address for receive tx
    rate?: number | undefined; // 100
    min?: number | undefined; // 0.001
    max?: ExchangeMaximum | undefined;
    fee?: ExchangeFee | undefined;
    partnerPaymentExtraId?: string | undefined; // Extra ID for payments to exchange for networks that require it (destinationTag)
    signature?: string | undefined; // Evercoin only, passed from createTrade response to confirmTrade request
    orderId?: string | undefined; // internal ID assigned to the trade by the exchange
    quoteId?: string | undefined;
    status?: ExchangeTradeStatus | undefined; // state of trade after confirmTrade
    receiveTxHash?: string | undefined; // hash of tx from exchange to user or DEX swap
    cid?: string | undefined; // google clientID
    offerReferenceId?: string | undefined; // coinswitch only
    rateIdentificator?: string | undefined; // rate identificator for fixed rate exchanges
    exchange?: string | undefined; // which exchange this trade belongs to, used for discrimination in ExchangeService
    quoteToken?: string | undefined; // fox.exchange only
    extraField?: string | undefined; // payments to user wallet extra field (payout)
    extraFieldDescription?: CoinExtraField | undefined;
    tags?: ExchangeTradeTag[] | undefined;
    id?: string | undefined; // internal DB id
    infoNote?: string | undefined;
    txKind?: TxKind | undefined; // transaction kind (e.g. whether it is just a simple transfer or a contract call)
    provider?: string | undefined; // name of the sub-provider of aggregators like SwapKit
    quoteSignature?: string | undefined; // server signature of the quote data, verified on trade confirmation

    // DEX extra fields
    isDex?: boolean | undefined;
    approvalNetworkFee?: NetworkFee | undefined; // estimated network fee for the approval transaction
    approvalType?: DexApprovalType | undefined;
    preapprovedStringAmount?: string | undefined; //  amount that was already approved
    approvalStringAmount?: string | undefined; //  amount to approve
    approvalSendTxHash?: string | undefined; // txid of approval transaction
    swapNetworkFee?: NetworkFee | undefined; // estimated network fee of the swap transaction
    swapSlippage?: string | undefined; // swap slippage in percent, for example "1.5"
    dexTx?:
        | {
            // tx data for approval or swap transaction
            from: string;
            to: string;
            value: string;
            data?: string;
        }
        | undefined;
    signData?: {
        type: "eip712-typed-data";
        data: object;
    };
    partialFill?: PartialFill | undefined; // indicator if the trade was partially filled
    // locally used fields
    offerType?: "bestRate" | "favorite" | undefined;
    tradeForm?: FormResponse;
    /** Bridge transfer speed the quote was made for */
    bridgeSpeed?: ExchangeBridgeSpeed;
    /** Bridge transfer speeds available on this route */
    bridgeSpeeds?: ExchangeBridgeSpeedOption[];
};

export interface ExchangeTradeSigned extends ExchangeTrade {
    /** SLIP24: Nonce for payment request signature */
    tradeSignature: string;
}

export interface ExtendedExchangeTrade extends ExchangeTrade {
    requestTradeErrorType?: "QUOTE_TIMEOUT" | "UNKNOWN" | undefined;
    newQuote?: ExchangeTrade | undefined; // A renewed quote, in case of a timeout
}

export interface CoinExtraField {
    name: string;
    description: string;
    required: boolean;
    type: "number" | "text" | "hex";
}

export interface ExchangeTradeQuoteRequest {
    send: CryptoId; // bitcoin
    receive: CryptoId; // litecoin
    sendStringAmount?: string | undefined; // "0.01"
    fromAddress?: string; // user's address from which the tx is sent - used in DEX
    receiveAddress?: string; // user's address where they'll receive exchanged crypto
    dex?: "enable" | "exclusively" | undefined; // 'enable' means add dex offers, 'exclusively' means only dex offers
    bridgeSpeed?: ExchangeBridgeSpeed; // Bridge transfer speed, only for bridges supporting both; provider picks a default per route and ignores speeds the route lacks
}

/** 'fast' settles in seconds for a protocol fee, 'standard' waits for source chain finality with no protocol fee */
export type ExchangeBridgeSpeed = "standard" | "fast";

export interface ExchangeBridgeSpeedOption {
    speed: ExchangeBridgeSpeed;
    /** Bridge protocol fee in percent of the send amount, for example 0.013; excludes `forwardFee` */
    feePercent: number;
    /** Estimated flat forwarding fee in send currency, for example "0.2"; quote `fee` includes the selected speed's */
    forwardFee: string;
}

export type ExchangeTradeQuoteResponse = ExchangeTrade[];

export interface ConfirmExchangeTradeRequest {
    trade: ExchangeTrade;
    receiveAddress: string; // address hash
    refundAddress: string; // address hash (optional because Changelly doesn't support it)
    approvalFlow?: boolean; // approval flow
    extraField?: string | undefined; // XRP destination tag, XMR label id, ...
    returnUrl?: string; // URL where to return after the trade is done
}

export interface WatchExchangeTradeResponse extends Partial<TradeError> {
    status?: ExchangeTradeStatus | undefined; // state of trade after confirmTrade
    sendAddress?: string | undefined; // exchange address for send tx
    partnerPaymentExtraId?: string | undefined; // extra ID for payments to exchange for networks that require it (destinationTag)
    receiveTxHash?: string | undefined;
    rate?: number | undefined;
    receiveStringAmount?: string | undefined; // "0.01"
    sendStringAmount?: string | undefined; // updated send amount from provider when it differs from the original quote
    partialFill?: PartialFill | undefined; // indicator if the trade was partially filled
    quoteSignature?: string | undefined; // server signature of the updated quote data
}

// utilityTypes

export interface CountryInfo {
    country: string;
    fiatCurrency?: string | undefined; // optional field, fiat currency based on country
}

export type TicketTopic = "Invity.io" | "Buy crypto" | "Exchange crypto" | "Invest in crypto";

export interface SupportTicket {
    name: string;
    email: string;
    description: string;
    topic: TicketTopic;
    reCaptchaV2Token?: string | undefined;
    reCaptchaV3Token?: string | undefined;
}

export interface SupportTicketResponse {
    error?: string | undefined;
    statusCode: number;
}

export interface CoinInfoServices {
    buy: boolean;
    sell: boolean;
    exchange: boolean;
}

export interface CoinInfo {
    symbol: string;
    name: string;
    coingeckoId: string;
    services: CoinInfoServices;
}

export interface Coins {
    [key: string]: CoinInfo;
}

export interface PlatformsInfo {
    id: string;
    name: string;
    nativeCoinSymbol: string;
}

export interface Platforms {
    [key: string]: PlatformsInfo;
}

export type BtcSwapComposeAmount =
    | {
        kind: "percent";
        value: number;
    }
    | {
        kind: "sats";
        value: string;
    };

export type BtcSwapComposeOutput =
    | {
        type: "opreturn";
        dataHex: string;
    }
    | {
        type: "payment";
        amount: BtcSwapComposeAmount;
    };

export interface BtcSwapComposeTemplate {
    extraOutputs: BtcSwapComposeOutput[];
}

export interface InfoResponse {
    platforms: Platforms;
    coins: Coins;
    config: {
        btcSwapComposeTemplate: BtcSwapComposeTemplate;
    };
}

// sell/voucher types

export type SellTradeFinalStatus =
    | "SUCCESS" // receive tx was created, waiting for receive tx to be mined
    | "ERROR" // the transaction was blocked, the customer will be contacted by email
    | "BLOCKED" // something went wrong during or after confirmTrade
    | "CANCELLED" // user cancelled the transaction
    | "REFUNDED"; // transaction has been refunded

export type SellTradeStatus =
    | "REQUESTING" // sending request to the partner
    | "LOGIN_REQUEST" // request to login to the partner's site
    | "SITE_ACTION_REQUEST" // request to transfer to the partner's site
    | "SUBMITTED" // request was submitted to the partner
    | "SEND_CRYPTO" // request to send crypto
    | "PENDING" // pending exchange to fiat
    | SellTradeFinalStatus;

export type SellProviderType = "Fiat" | "Voucher";

export type SellFiatFlowType = "BANK_ACCOUNT" | "PAYMENT_GATE" | "N/A";

export interface SellProviderInfo extends BuySellProviderMetadata {
    type: SellProviderType;
    tradedFiatCurrencies?: string[]; // ['EUR', 'USD']
    quoteInfo?: string; // some info text shown on quote
    paymentMethods?: SellCryptoPaymentMethod[];
    disabledPaymentMethods?: SellCryptoPaymentMethod[];
    flow?: SellFiatFlowType;
    isRefundAddressRequired?: boolean;
    pendingTimeout?: number; // time until a SUBMITTED transaction automatically changes to PENDING, null means it does not change
    lockSendAmount?: boolean; // should be used when it's necessary to have the exact amount match between the trade and the transaction */
}

export interface SellListResponse {
    country: string;
    subdivision?: string;
    suggestedFiatCurrency?: string | undefined;
    providers: SellProviderInfo[];
}

export type SellCryptoPaymentMethod =
    | "bankTransfer"
    | "creditCard"
    | "sepa"
    | "ach"
    | "skrill"
    | "neteller"
    | "dcinterac"
    | "fasterPayment"
    | "pix";

export type SellTradeTag = "renewed" | "alternativeCurrency" | "bestRate" | "favorite" | "wantFiat" | "widget";

export interface SellFiatTradeQuoteRequest {
    amountInCrypto: boolean; // true for cryptoAmount, false for fiatAmount
    fiatStringAmount?: string | undefined; // 1000 - will pay fiat amount
    fiatCurrency: string; // USD
    cryptoStringAmount?: string | undefined; // 0.3 - requested amount in crypto currency
    cryptoCurrency: CryptoId; // bitcoin
    country?: string | undefined;
    subdivision?: string | undefined;
    paymentMethod?: SellCryptoPaymentMethod | undefined;
    flows?: SellFiatFlowType[] | undefined;
}

export type SellFiatTradeQuoteResponse = SellFiatTrade[];

export interface SellFiatTrade extends TradeCommon {
    amountInCrypto?: boolean | undefined; // true for cryptoAmount, false for fiatAmount
    fiatStringAmount?: string | undefined; // 1000
    fiatCurrency?: string | undefined; // EUR
    cryptoCurrency?: CryptoId | undefined; // bitcoin
    cryptoStringAmount?: string | undefined; // 0.12345
    rate?: number | undefined; // 100
    quoteId?: string | undefined; // ID of the quote assigned by exchange
    orderId?: string | undefined; // ID of the order assigned by us
    paymentId?: string | undefined; // ID of the payment assigned by the partner
    originalPaymentId?: string | undefined; // ID of the payment assigned by us and later changed by the partner
    eventId?: string | undefined; // ID of the last event which modified the trade
    siteUrl?: string | undefined; // sell site url
    status?: SellTradeStatus | undefined; // state of trade after confirmTrade
    refundAddress?: string | undefined; // crypto address to which sent crypto currency will be returned in case of a refund
    refundAddressExtraId?: string | undefined; // Extra ID for returns to exchange for networks that require it (destinationTag)
    destinationAddress?: string | undefined; // crypto address to which sent crypto currency to sell
    destinationPaymentExtraId?: string | undefined; // Extra ID for payments to exchange for networks that require it (destinationTag)
    destinationPaymentExtraIdDescription?: CoinExtraField;
    error?: string | undefined; // something went wrong
    exchange?: string | undefined; // which exchange this trade belongs to, used for discrimination in ExchangeService
    validUntil?: string | undefined; // timestamp in ISO format of offer validity
    txid?: string | undefined; // txid of crypto transaction
    tags?: SellTradeTag[] | undefined;
    cid?: string | undefined; // google clientID
    minFiat?: number | undefined;
    maxFiat?: number | undefined;
    minCrypto?: number | undefined;
    maxCrypto?: number | undefined;
    paymentMethod?: SellCryptoPaymentMethod | undefined;
    paymentMethodName?: string | undefined;
    infoNote?: string | undefined;
    country?: string | undefined; // CZ
    bankAccount?: BankAccount | undefined; // selected bank account
    bankAccounts?: BankAccount[] | undefined; // list of available bank accounts
    id?: string | undefined; // internal DB id
    partnerData?: string | undefined; // arbitrary data specific for the partner
    partnerData2?: string | undefined; // arbitrary data specific for the partner
}

export interface SellFiatTradeSigned extends SellFiatTrade {
    /** SLIP24: Signature of the trade */
    tradeSignature: string;
}

export interface SellVoucherTradeQuoteRequest {
    cryptoCurrency?: CryptoId | undefined; // bitcoin
    language?: string | undefined; // en
    country?: string | undefined; // cz
    refundAddress?: string | undefined; // crypto address to which sent crypto currency to sell
}

export interface SellVoucherTrade {
    siteUrl?: string | undefined;
    error?: string | undefined; // something went wrong
    exchange?: string | undefined; // which exchange this trade belongs to, used for discrimination in ExchangeService
    status?: SellTradeStatus | undefined; // state of trade after request trade
    cryptoCurrency?: CryptoId | undefined; // bitcoin
    cryptoAmount?: number | undefined; // 0.12345
    destinationAddress?: string | undefined; // crypto address to which sent crypto currency to sell
    paymentId?: string | undefined; // ID of the order assigned by us
}

export interface SellVoucherTradeRequest {
    exchange: string; // which exchange this trade belongs to, used for discrimination in ExchangeService
    cryptoCurrency: CryptoId;
    data: any; // data returned by post message
}

export type SellVoucherTradeQuoteResponse = SellVoucherTrade[];

export type SellFiatTradeFormResponse = FormResponse;

export interface SellFiatTradeRequest {
    /**
     * The trade object
     */
    trade: SellFiatTrade;
    /**
     * URL where to return after the trade is done
     */
    returnUrl?: string | undefined;
}

export interface SellFiatTradeResponse {
    trade: SellFiatTrade;
    tradeForm?: SellFiatTradeFormResponse | undefined;
    requestTradeErrorType?: "QUOTE_TIMEOUT" | "UNKNOWN" | undefined;
    newQuote?: SellFiatTrade | undefined;
}

export interface WatchSellTradeResponse {
    status?: SellTradeStatus | undefined; // new state of trade
    error?: string | undefined; // something went wrong
    destinationAddress?: string | undefined; // crypto address to which sent crypto currency to sell
    destinationPaymentExtraId?: string | undefined; // extra ID for payments to exchange for networks that require it (destinationTag)
    cryptoStringAmount?: string | undefined; // crypto amount to send in case of change on provider's side (Banxa)
    fiatStringAmount?: string | undefined; // updated fiat amount from provider
    fiatCurrency?: string | undefined; // updated fiat currency from provider
    rate?: number | undefined; // updated exchange rate from provider
    paymentMethod?: SellCryptoPaymentMethod | undefined; // updated payment method from provider
    paymentMethodName?: string | undefined; // updated payment method display name from provider
}

export interface PaymentRequestOutput {
    address: string;
    amount: string;
}

export interface CreateTradeSignatureRequestSell {
    type: "sell";
    /** ID of the trade - `paymentId` for sell */
    id: string;
    nonce: string;
    sendSlip44: number;
    outputs: PaymentRequestOutput[];
    memoText: string;
}

export interface CreateTradeSignatureRequestExchange {
    type: "exchange";
    /** ID of the trade - `orderId` for exchange */
    id: string;
    nonce: string;
    sendSlip44: number;
    receiveSlip44: number;
    outputs: PaymentRequestOutput[];
}

export type CreateTradeSignatureRequest =
    | CreateTradeSignatureRequestSell
    | CreateTradeSignatureRequestExchange;
