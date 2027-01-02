import validator from "validator";

/************************************************
 *                                               *
 *                  IMPORT TESTS                 *
 *                                               *
 ************************************************/
import blacklistFunc from "validator/lib/blacklist";
import containsFunc from "validator/lib/contains";
import equalsFunc from "validator/lib/equals";
import escapeFunc from "validator/lib/escape";
import isAbaRoutingFunc from "validator/lib/isAbaRouting";
import isAfterFunc, { IsAfterOptions } from "validator/lib/isAfter";
import isAlphaFunc from "validator/lib/isAlpha";
import isAlphanumericFunc from "validator/lib/isAlphanumeric";
import isAsciiFunc from "validator/lib/isAscii";
import isBase32Func from "validator/lib/isBase32";
import isBase58Func from "validator/lib/isBase58";
import isBase64Func from "validator/lib/isBase64";
import isBeforeFunc, { IsBeforeOptions } from "validator/lib/isBefore";
import isBICFunc from "validator/lib/isBIC";
import isBooleanFunc from "validator/lib/isBoolean";
import isBtcAddressFunc from "validator/lib/isBtcAddress";
import isByteLengthFunc, { IsByteLengthOptions } from "validator/lib/isByteLength";
import isCreditCardFunc from "validator/lib/isCreditCard";
import isCurrencyFunc from "validator/lib/isCurrency";
import isDataURIFunc from "validator/lib/isDataURI";
import isDateFunc, { IsDateOptions } from "validator/lib/isDate";
import isDecimalFunc from "validator/lib/isDecimal";
import isDivisibleByFunc from "validator/lib/isDivisibleBy";
import isEANFunc from "validator/lib/isEAN";
import isEmailFunc from "validator/lib/isEmail";
import isEmptyFunc from "validator/lib/isEmpty";
import isEthereumAddressFunc from "validator/lib/isEthereumAddress";
import isFloatFunc from "validator/lib/isFloat";
import isFQDNFunc, { IsFQDNOptions } from "validator/lib/isFQDN";
import isFullWidthFunc from "validator/lib/isFullWidth";
import isHalfWidthFunc from "validator/lib/isHalfWidth";
import isHashFunc from "validator/lib/isHash";
import isHexadecimalFunc from "validator/lib/isHexadecimal";
import isHexColorFunc from "validator/lib/isHexColor";
import isHSLFunc from "validator/lib/isHSL";
import isIBANFunc, { IBANLocale, IsIBANOptions, locales as isIBANLocales } from "validator/lib/isIBAN";
import isIMEIFunc from "validator/lib/isIMEI";
import isInFunc from "validator/lib/isIn";
import isIntFunc from "validator/lib/isInt";
import isIPFunc, { IPVersion, IsIPOptions } from "validator/lib/isIP";
import isIPRange from "validator/lib/isIPRange";
import isISBNFunc from "validator/lib/isISBN";
import isISINFunc from "validator/lib/isISIN";
import isISO15924Func from "validator/lib/isISO15924";
import isISO31661Alpha2Func from "validator/lib/isISO31661Alpha2";
import isISO31661Alpha3Func from "validator/lib/isISO31661Alpha3";
import isISO31661NumericFunc from "validator/lib/isISO31661Numeric";
import isISO4217Func from "validator/lib/isISO4217";
import { isFreightContainerID as isFreightContainerIDFunc, isISO6346 as isISO6346Func } from "validator/lib/isISO6346";
import isISO6391Func from "validator/lib/isISO6391";
import isISO8601Func from "validator/lib/isISO8601";
import isISRCFunc from "validator/lib/isISRC";
import isISSNFunc from "validator/lib/isISSN";
import isJSONFunc, { IsJSONOptions } from "validator/lib/isJSON";
import isJWTFunc from "validator/lib/isJWT";
import isLatLongFunc, { IsLatLongOptions } from "validator/lib/isLatLong";
import isLengthFunc, { IsLengthOptions } from "validator/lib/isLength";
import isLicensePlateFunc from "validator/lib/isLicensePlate";
import isLocaleFunc from "validator/lib/isLocale";
import isLowercaseFunc from "validator/lib/isLowercase";
import isLuhnNumberFunc from "validator/lib/isLuhnNumber";
import isMACAddressFunc from "validator/lib/isMACAddress";
import isMailtoURIFunc from "validator/lib/isMailtoURI";
import isMD5Func from "validator/lib/isMD5";
import isMimeTypeFunc from "validator/lib/isMimeType";
import isMobilePhoneFunc, { locales as isMobilePhoneLocales } from "validator/lib/isMobilePhone";
import isMongoIdFunc from "validator/lib/isMongoId";
import isMultibyteFunc from "validator/lib/isMultibyte";
import isNumericFunc from "validator/lib/isNumeric";
import isOctalFunc from "validator/lib/isOctal";
import isPassportNumberFunc, {
    locales as isPassportNumberLocales,
    PassportNumberLocale,
} from "validator/lib/isPassportNumber";
import isPortFunc from "validator/lib/isPort";
import isPostalCodeFunc, { locales as isPostalCodeLocales } from "validator/lib/isPostalCode";
import isRgbColorFunc, { IsRgbColorOptions } from "validator/lib/isRgbColor";
import isSemVerFunc from "validator/lib/isSemVer";
import isSlugFunc from "validator/lib/isSlug";
import isStrongPasswordFunc from "validator/lib/isStrongPassword";
import isSurrogatePairFunc from "validator/lib/isSurrogatePair";
import isTaxIDFunc from "validator/lib/isTaxID";
import isTimeFunc, { IsTimeOptions } from "validator/lib/isTime";
import isULIDFunc from "validator/lib/isULID";
import isUppercaseFunc from "validator/lib/isUppercase";
import isURLFunc from "validator/lib/isURL";
import isUUIDFunc from "validator/lib/isUUID";
import isVariableWidthFunc from "validator/lib/isVariableWidth";
import isVatFunc, { VATCountryCode } from "validator/lib/isVAT";
import isWhitelistedFunc from "validator/lib/isWhitelisted";
import ltrimFunc from "validator/lib/ltrim";
import matchesFunc from "validator/lib/matches";
import normalizeEmailFunc from "validator/lib/normalizeEmail";
import rtrimFunc from "validator/lib/rtrim";
import stripLowFunc from "validator/lib/stripLow";
import toBooleanFunc from "validator/lib/toBoolean";
import toDateFunc from "validator/lib/toDate";
import toFloatFunc from "validator/lib/toFloat";
import toIntFunc from "validator/lib/toInt";
import trimFunc from "validator/lib/trim";
import unescapeFunc from "validator/lib/unescape";
import whitelistFunc from "validator/lib/whitelist";

{
    let _blacklist = validator.blacklist;
    _blacklist = blacklistFunc;

    let _contains = validator.contains;
    _contains = containsFunc;

    let _equals = validator.equals;
    _equals = equalsFunc;

    let _escape = validator.escape;
    _escape = escapeFunc;

    // $ExpectType (str: string) => boolean
    let _isAbaRouting = validator.isAbaRouting;
    _isAbaRouting = isAbaRoutingFunc;

    let _isAfter = validator.isAfter;
    _isAfter = isAfterFunc;

    let _isAlpha = validator.isAlpha;
    _isAlpha = isAlphaFunc;

    let _isAlphanumeric = validator.isAlphanumeric;
    _isAlphanumeric = isAlphanumericFunc;

    let _isAscii = validator.isAscii;
    _isAscii = isAsciiFunc;

    let _isBase32 = validator.isBase32;
    _isBase32 = isBase32Func;

    let _isBase58 = validator.isBase58;
    _isBase58 = isBase58Func;

    let _isBase64 = validator.isBase64;
    _isBase64 = isBase64Func;

    let _isBefore = validator.isBefore;
    _isBefore = isBeforeFunc;

    validator.isIBAN; // $ExpectType (str: string, options?: IsIBANOptions | undefined) => boolean
    isIBANFunc; // $ExpectType (str: string, options?: IsIBANOptions | undefined) => boolean
    validator.ibanLocales;

    let _isBIC = validator.isBIC;
    _isBIC = isBICFunc;

    validator.isBoolean; // $ExpectType (str: string, options?: Options | undefined) => boolean
    isBooleanFunc; // $ExpectType (str: string, options?: Options | undefined) => boolean

    let _isByteLength = validator.isByteLength;
    _isByteLength = isByteLengthFunc;

    let _isCreditCard = validator.isCreditCard; // $ExpectType (str: string, options?: IsCreditCardOptions | undefined) => boolean
    _isCreditCard = isCreditCardFunc; // $ExpectType (str: string, options?: IsCreditCardOptions | undefined) => boolean

    let _isCurrency = validator.isCurrency;
    _isCurrency = isCurrencyFunc;

    let _isEthereumAddress = validator.isEthereumAddress;
    _isEthereumAddress = isEthereumAddressFunc;

    let _isBtcAddress = validator.isBtcAddress;
    _isBtcAddress = isBtcAddressFunc;

    let _isDataURI = validator.isDataURI;
    _isDataURI = isDataURIFunc;

    let _isDate = validator.isDate;
    _isDate = isDateFunc;

    let _isDecimal = validator.isDecimal;
    _isDecimal = isDecimalFunc;

    let _isDivisibleBy = validator.isDivisibleBy;
    _isDivisibleBy = isDivisibleByFunc;

    let _isEmail = validator.isEmail;
    _isEmail = isEmailFunc;

    let _isEmpty = validator.isEmpty;
    _isEmpty = isEmptyFunc;

    let _isFQDN = validator.isFQDN;
    _isFQDN = isFQDNFunc;

    let _isFloat = validator.isFloat;
    _isFloat = isFloatFunc;

    let _isFullWidth = validator.isFullWidth;
    _isFullWidth = isFullWidthFunc;

    let _isHalfWidth = validator.isHalfWidth;
    _isHalfWidth = isHalfWidthFunc;

    let _isHash = validator.isHash;
    _isHash = isHashFunc;

    let _isHexColor = validator.isHexColor;
    _isHexColor = isHexColorFunc;

    let _isHSL = validator.isHSL;
    _isHSL = isHSLFunc;

    let _isRgbColor = validator.isRgbColor;
    _isRgbColor = isRgbColorFunc;

    let _isHexadecimal = validator.isHexadecimal;
    _isHexadecimal = isHexadecimalFunc;

    let _isIP = validator.isIP;
    _isIP = isIPFunc;

    let _isIPRange = validator.isIPRange;
    _isIPRange = isIPRange;

    let _isISBN = validator.isISBN;
    _isISBN = isISBNFunc;

    let _isEAN = validator.isEAN;
    _isEAN = isEANFunc;

    let _isISSN = validator.isISSN;
    _isISSN = isISSNFunc;

    let _isISIN = validator.isISIN;
    _isISIN = isISINFunc;

    let _isISO15924 = validator.isISO15924;
    _isISO15924 = isISO15924Func;

    let _isISO8601 = validator.isISO8601;
    _isISO8601 = isISO8601Func;

    validator.isISO31661Alpha2; // $ExpectType (str: string) => boolean
    isISO31661Alpha2Func; // $ExpectType (str: string) => boolean

    let _isISO31661Alpha3 = validator.isISO31661Alpha3;
    _isISO31661Alpha3 = isISO31661Alpha3Func;

    let _isISO31661Numeric = validator.isISO31661Numeric;
    _isISO31661Numeric = isISO31661NumericFunc;

    validator.isISO4217; // $ExpectType (str: string) => boolean
    isISO4217Func; // $ExpectType (str: string) => boolean

    validator.isISO6346; // $ExpectType (str: string) => boolean
    validator.isFreightContainerID; // $ExpectType (str: string) => boolean
    isISO6346Func; // $ExpectType (str: string) => boolean
    isFreightContainerIDFunc; // $ExpectType (str: string) => boolean

    validator.isISO6391; // $ExpectType (str: string) => boolean
    isISO6391Func; // $ExpectType (str: string) => boolean

    let _isISRC = validator.isISRC;
    _isISRC = isISRCFunc;

    let _isIMEI = validator.isIMEI;
    _isIMEI = isIMEIFunc;

    let _isIn = validator.isIn;
    _isIn = isInFunc;

    let _isInt = validator.isInt;
    _isInt = isIntFunc;

    let _isJSON = validator.isJSON;
    _isJSON = isJSONFunc;

    let _isJWT = validator.isJWT;
    _isJWT = isJWTFunc;

    let _isLatLong = validator.isLatLong;
    _isLatLong = isLatLongFunc;

    let _isLength = validator.isLength;
    _isLength = isLengthFunc;

    // $ExpectType { (str: string, locale: "any" | LicensePlateLocale): boolean; (str: string, locale: string): unknown; }
    let _isLicensePlate = validator.isLicensePlate;
    _isLicensePlate = isLicensePlateFunc;

    let _isLocale = validator.isLocale;
    _isLocale = isLocaleFunc;

    let _isLowercase = validator.isLowercase;
    _isLowercase = isLowercaseFunc;

    // $ExpectType (str: string) => boolean
    let _isLuhnNumber = validator.isLuhnNumber;
    _isLuhnNumber = isLuhnNumberFunc;

    let _isMACAddress = validator.isMACAddress;
    _isMACAddress = isMACAddressFunc;

    let _isMD5 = validator.isMD5;
    _isMD5 = isMD5Func;

    let _isMailtoURI = validator.isMailtoURI;
    _isMailtoURI = isMailtoURIFunc;

    let _isMimeType = validator.isMimeType;
    _isMimeType = isMimeTypeFunc;

    let _isMobilePhone = validator.isMobilePhone;
    _isMobilePhone = isMobilePhoneFunc;

    let _isMongoId = validator.isMongoId;
    _isMongoId = isMongoIdFunc;

    let _isMultibyte = validator.isMultibyte;
    _isMultibyte = isMultibyteFunc;

    let _isNumeric = validator.isNumeric;
    _isNumeric = isNumericFunc;

    let _isOctal = validator.isOctal;
    _isOctal = isOctalFunc;

    let _isPassportNumber = validator.isPassportNumber;
    _isPassportNumber = isPassportNumberFunc;
    validator.passportNumberLocales; // $ExpectType PassportNumberLocale[]
    isPassportNumberLocales; // $ExpectType PassportNumberLocale[]

    let _isPort = validator.isPort;
    _isPort = isPortFunc;

    let _isPostalCode = validator.isPostalCode;
    _isPostalCode = isPostalCodeFunc;

    let _isSemVer = validator.isSemVer;
    _isSemVer = isSemVerFunc;

    let _isStrongPassword = validator.isStrongPassword;
    _isStrongPassword = isStrongPasswordFunc;

    let _isSurrogatePair = validator.isSurrogatePair;
    _isSurrogatePair = isSurrogatePairFunc;

    let _isTime = validator.isTime;
    _isTime = isTimeFunc;

    let _isULID = validator.isULID;
    _isULID = isULIDFunc;

    let _isURL = validator.isURL;
    _isURL = isURLFunc;

    let _isUUID = validator.isUUID;
    _isUUID = isUUIDFunc;

    let _isTaxID = validator.isTaxID;
    _isTaxID = isTaxIDFunc;

    let _isUppercase = validator.isUppercase;
    _isUppercase = isUppercaseFunc;

    let _isVariableWidth = validator.isVariableWidth;
    _isVariableWidth = isVariableWidthFunc;

    let _isWhitelisted = validator.isWhitelisted;
    _isWhitelisted = isWhitelistedFunc;

    let _ltrim = validator.ltrim;
    _ltrim = ltrimFunc;

    let _matches = validator.matches;
    _matches = matchesFunc;

    let _normalizeEmail = validator.normalizeEmail;
    _normalizeEmail = normalizeEmailFunc;

    let _rtrim = validator.rtrim;
    _rtrim = rtrimFunc;

    let _stripLow = validator.stripLow;
    _stripLow = stripLowFunc;

    let _toBoolean = validator.toBoolean;
    _toBoolean = toBooleanFunc;

    let _toDate = validator.toDate;
    _toDate = toDateFunc;

    let _toFloat = validator.toFloat;
    _toFloat = toFloatFunc;

    let _toInt = validator.toInt;
    _toInt = toIntFunc;

    let _trim = validator.trim;
    _trim = trimFunc;

    let _unescape = validator.unescape;
    _unescape = unescapeFunc;

    let _whitelist = validator.whitelist;
    _whitelist = whitelistFunc;

    let _isSlug = validator.isSlug;
    _isSlug = isSlugFunc;
}

/************************************************
 *                                               *
 *                  ES IMPORT TESTS              *
 *                                               *
 ************************************************/
import blacklistFuncEs from "validator/es/lib/blacklist";
import containsFuncEs from "validator/es/lib/contains";
import equalsFuncEs from "validator/es/lib/equals";
import escapeFuncEs from "validator/es/lib/escape";
import isAbaRoutingFuncEs from "validator/es/lib/isAbaRouting";
import isAfterFuncEs, { IsAfterOptions as IsAfterOptionsEs } from "validator/es/lib/isAfter";
import isAlphaFuncEs from "validator/es/lib/isAlpha";
import isAlphanumericFuncEs from "validator/es/lib/isAlphanumeric";
import isAsciiFuncEs from "validator/es/lib/isAscii";
import isBase32FuncEs from "validator/es/lib/isBase32";
import isBase58FuncEs from "validator/es/lib/isBase58";
import isBase64FuncEs from "validator/es/lib/isBase64";
import isBeforeFuncEs, { IsBeforeOptions as IsBeforeOptionsEs } from "validator/es/lib/isBefore";
import isBICFuncEs from "validator/es/lib/isBIC";
import isBooleanFuncEs from "validator/es/lib/isBoolean";
import isBtcAddressFuncEs from "validator/es/lib/isBtcAddress";
import isByteLengthFuncEs, { IsByteLengthOptions as IsByteLengthOptionsEs } from "validator/es/lib/isByteLength";
import isCreditCardFuncEs from "validator/es/lib/isCreditCard";
import isCurrencyFuncEs from "validator/es/lib/isCurrency";
import isDataURIFuncEs from "validator/es/lib/isDataURI";
import isDateFuncEs, { IsDateOptions as IsDateOptionsEs } from "validator/es/lib/isDate";
import isDecimalFuncEs from "validator/es/lib/isDecimal";
import isDivisibleByFuncEs from "validator/es/lib/isDivisibleBy";
import isEANFuncEs from "validator/es/lib/isEAN";
import isEmailFuncEs from "validator/es/lib/isEmail";
import isEmptyFuncEs from "validator/es/lib/isEmpty";
import isEthereumAddressFuncEs from "validator/es/lib/isEthereumAddress";
import isFloatFuncEs from "validator/es/lib/isFloat";
import isFQDNFuncEs, { IsFQDNOptions as IsFQDNOptionsEs } from "validator/es/lib/isFQDN";
import isFullWidthFuncEs from "validator/es/lib/isFullWidth";
import isHalfWidthFuncEs from "validator/es/lib/isHalfWidth";
import isHashFuncEs from "validator/es/lib/isHash";
import isHexadecimalFuncEs from "validator/es/lib/isHexadecimal";
import isHexColorFuncEs from "validator/es/lib/isHexColor";
import isHSLFuncEs from "validator/es/lib/isHSL";
import isIBANFuncEs, {
    IBANLocale as IBANLocaleEs,
    IsIBANOptions as IsIBANOptionsEs,
    locales as isIBANLocalesEs,
} from "validator/es/lib/isIBAN";
import isInFuncEs from "validator/es/lib/isIn";
import isIntFuncEs from "validator/es/lib/isInt";
import isIPFuncEs, { IPVersion as IPVersionEs, IsIPOptions as IsIPOptionsEs } from "validator/es/lib/isIP";
import isIPRangeFuncEs from "validator/es/lib/isIPRange";
import isISBNFuncEs from "validator/es/lib/isISBN";
import isISINFuncEs from "validator/es/lib/isISIN";
import isISO15924FuncEs from "validator/es/lib/isISO15924";
import isISO31661Alpha2FuncEs, { CountryCodes } from "validator/es/lib/isISO31661Alpha2";
import isISO31661Alpha3FuncEs from "validator/es/lib/isISO31661Alpha3";
import isISO31661NumericFuncEs from "validator/es/lib/isISO31661Numeric";
import isISO4217FuncEs, { CurrencyCodes } from "validator/es/lib/isISO4217";
import isIso6346FuncEs from "validator/es/lib/isISO6346";
import isISO6391FuncEs from "validator/es/lib/isISO6391";
import isISO8601FuncEs from "validator/es/lib/isISO8601";
import isISRCFuncEs from "validator/es/lib/isISRC";
import isISSNFuncEs from "validator/es/lib/isISSN";
import isJSONFuncEs, { IsJSONOptions as IsJSONOptionsEs } from "validator/es/lib/isJSON";
import isJWTFuncEs from "validator/es/lib/isJWT";
import isLatLongFuncEs, { IsLatLongOptions as IsLatLongOptionsEs } from "validator/es/lib/isLatLong";
import isLengthFuncEs, { IsLengthOptions as IsLengthOptionsEs } from "validator/es/lib/isLength";
import isLicensePlateFuncEs from "validator/es/lib/isLicensePlate";
import isLocaleFuncEs from "validator/es/lib/isLocale";
import isLowercaseFuncEs from "validator/es/lib/isLowercase";
import isLuhnNumberFuncEs from "validator/es/lib/isLuhnNumber";
import isMACAddressFuncEs from "validator/es/lib/isMACAddress";
import isMailtoURIFuncEs from "validator/es/lib/isMailtoURI";
import isMD5FuncEs from "validator/es/lib/isMD5";
import isMimeTypeFuncEs from "validator/es/lib/isMimeType";
import isMobilePhoneFuncEs, { locales as isMobilePhoneLocalesEs } from "validator/es/lib/isMobilePhone";
import isMongoIdFuncEs from "validator/es/lib/isMongoId";
import isMultibyteFuncEs from "validator/es/lib/isMultibyte";
import isNumericFuncEs from "validator/es/lib/isNumeric";
import isOctalFuncEs from "validator/es/lib/isOctal";
import isPassportNumberFuncEs, {
    locales as isPassportNumberLocalesEs,
    PassportNumberLocale as PassportNumberLocaleEs,
} from "validator/es/lib/isPassportNumber";
import isPortFuncEs from "validator/es/lib/isPort";
import isPostalCodeFuncEs, { locales as isPostalCodeLocalesEs } from "validator/es/lib/isPostalCode";
import isRgbColorFuncEs, { IsRgbColorOptions as IsRgbColorOptionsEs } from "validator/es/lib/isRgbColor";
import isSemVerFuncEs from "validator/es/lib/isSemVer";
import isSlugFuncEs from "validator/es/lib/isSlug";
import isStrongPasswordFuncEs from "validator/es/lib/isStrongPassword";
import isSurrogatePairFuncEs from "validator/es/lib/isSurrogatePair";
import isTaxIDFuncEs from "validator/es/lib/isTaxID";
import isTimeFuncEs, { IsTimeOptions as IsTimeOptionsEs } from "validator/es/lib/isTime";
import isULIDFuncEs from "validator/es/lib/isULID";
import isUppercaseFuncEs from "validator/es/lib/isUppercase";
import isURLFuncEs from "validator/es/lib/isURL";
import isUUIDFuncEs from "validator/es/lib/isUUID";
import isVariableWidthFuncEs from "validator/es/lib/isVariableWidth";
import isVATFuncEs, { VATCountryCode as VATCountryCodeEs } from "validator/es/lib/isVAT";
import isWhitelistedFuncEs from "validator/es/lib/isWhitelisted";
import ltrimFuncEs from "validator/es/lib/ltrim";
import matchesFuncEs from "validator/es/lib/matches";
import normalizeEmailFuncEs from "validator/es/lib/normalizeEmail";
import rtrimFuncEs from "validator/es/lib/rtrim";
import stripLowFuncEs from "validator/es/lib/stripLow";
import toBooleanFuncEs from "validator/es/lib/toBoolean";
import toDateFuncEs from "validator/es/lib/toDate";
import toFloatFuncEs from "validator/es/lib/toFloat";
import toIntFuncEs from "validator/es/lib/toInt";
import trimFuncEs from "validator/es/lib/trim";
import unescapeFuncEs from "validator/es/lib/unescape";
import whitelistFuncEs from "validator/es/lib/whitelist";

/************************************************
 *                                               *
 *                  API TESTS                    *
 *                                               *
 ************************************************/
const any: any = null;

// **************
// * Validators *
// **************

{
    let result: boolean;

    result = validator.contains("sample", "sample");
    result = validator.contains("Sample", "sample", { ignoreCase: true });
    result = validator.contains("sampletestsample", "sample", { minOccurrences: 2 });
    result = validator.contains("Sampletestsample", "sample", { ignoreCase: true, minOccurrences: 2 });

    result = validator.equals("sample", "sample");

    result = validator.isAbaRouting("sample");

    result = validator.isAfter("sample");
    result = validator.isAfter("sample", new Date().toString());
    result = validator.isAfter("sample", {} satisfies IsAfterOptions);
    result = validator.isAfter("sample", { comparisonDate: undefined });
    result = validator.isAfter("sample", { comparisonDate: new Date().toString() });

    result = validator.isAlpha("sample");
    result = validator.isAlpha("sample", "ar");
    result = validator.isAlpha("sample", "ar-AE");
    result = validator.isAlpha("sample", "ar-BH");
    result = validator.isAlpha("sample", "ar-DZ");
    result = validator.isAlpha("sample", "ar-EG");
    result = validator.isAlpha("sample", "ar-IQ");
    result = validator.isAlpha("sample", "ar-JO");
    result = validator.isAlpha("sample", "ar-KW");
    result = validator.isAlpha("sample", "ar-LB");
    result = validator.isAlpha("sample", "ar-LY");
    result = validator.isAlpha("sample", "ar-MA");
    result = validator.isAlpha("sample", "ar-QA");
    result = validator.isAlpha("sample", "ar-QM");
    result = validator.isAlpha("sample", "ar-SA");
    result = validator.isAlpha("sample", "ar-SD");
    result = validator.isAlpha("sample", "ar-SY");
    result = validator.isAlpha("sample", "ar-TN");
    result = validator.isAlpha("sample", "ar-YE");
    result = validator.isAlpha("sample", "az-AZ");
    result = validator.isAlpha("sample", "bg-BG");
    result = validator.isAlpha("sample", "bn");
    result = validator.isAlpha("sample", "bn-BD");
    result = validator.isAlpha("sample", "bn-IN");
    result = validator.isAlpha("sample", "cs-CZ");
    result = validator.isAlpha("sample", "da-DK");
    result = validator.isAlpha("sample", "de-DE");
    result = validator.isAlpha("sample", "el-GR");
    result = validator.isAlpha("sample", "en-AU");
    result = validator.isAlpha("sample", "en-GB");
    result = validator.isAlpha("sample", "en-HK");
    result = validator.isAlpha("sample", "en-IN");
    result = validator.isAlpha("sample", "en-NZ");
    result = validator.isAlpha("sample", "en-US");
    result = validator.isAlpha("sample", "en-ZA");
    result = validator.isAlpha("sample", "en-ZM");
    result = validator.isAlpha("sample", "eo");
    result = validator.isAlpha("sample", "es-ES");
    result = validator.isAlpha("sample", "fa");
    result = validator.isAlpha("sample", "fa-AF");
    result = validator.isAlpha("sample", "fa-IR");
    result = validator.isAlpha("sample", "fi-FI");
    result = validator.isAlpha("sample", "fr-CA");
    result = validator.isAlpha("sample", "fr-FR");
    result = validator.isAlpha("sample", "gu-IN");
    result = validator.isAlpha("sample", "he");
    result = validator.isAlpha("sample", "hi-IN");
    result = validator.isAlpha("sample", "hu-HU");
    result = validator.isAlpha("sample", "it-IT");
    result = validator.isAlpha("sample", "ja-JP");
    result = validator.isAlpha("sample", "kk-KZ");
    result = validator.isAlpha("sample", "kn-IN");
    result = validator.isAlpha("sample", "ko-KR");
    result = validator.isAlpha("sample", "ku-IQ");
    result = validator.isAlpha("sample", "ml-IN");
    result = validator.isAlpha("sample", "nb-NO");
    result = validator.isAlpha("sample", "nl-NL");
    result = validator.isAlpha("sample", "nn-NO");
    result = validator.isAlpha("sample", "or-IN");
    result = validator.isAlpha("sample", "pa-IN");
    result = validator.isAlpha("sample", "pl-PL");
    result = validator.isAlpha("sample", "pl-Pl");
    result = validator.isAlpha("sample", "pt-BR");
    result = validator.isAlpha("sample", "pt-PT");
    result = validator.isAlpha("sample", "ru-RU");
    result = validator.isAlpha("sample", "si-LK");
    result = validator.isAlpha("sample", "sl-SI");
    result = validator.isAlpha("sample", "sk-SK");
    result = validator.isAlpha("sample", "sr-RS");
    result = validator.isAlpha("sample", "sr-RS@latin");
    result = validator.isAlpha("sample", "sv-SE");
    result = validator.isAlpha("sample", "ta-IN");
    result = validator.isAlpha("sample", "te-IN");
    result = validator.isAlpha("sample", "th-TH");
    result = validator.isAlpha("sample", "tr-TR");
    result = validator.isAlpha("sample", "uk-UA");
    result = validator.isAlpha("sample", "vi-VN");
    result = validator.isAlpha("sample", undefined, { ignore: /[\s!?]/g });
    result = validator.isAlpha("sample", "fr-FR", { ignore: /[\s!?]/g });
    result = validator.isAlpha("sample", "fr-FR", { ignore: " !?" });

    result = validator.isAlphanumeric("sample");
    result = validator.isAlphanumeric("sample", "ar");
    result = validator.isAlphanumeric("sample", "ar-AE");
    result = validator.isAlphanumeric("sample", "ar-BH");
    result = validator.isAlphanumeric("sample", "ar-DZ");
    result = validator.isAlphanumeric("sample", "ar-EG");
    result = validator.isAlphanumeric("sample", "ar-IQ");
    result = validator.isAlphanumeric("sample", "ar-JO");
    result = validator.isAlphanumeric("sample", "ar-KW");
    result = validator.isAlphanumeric("sample", "ar-LB");
    result = validator.isAlphanumeric("sample", "ar-LY");
    result = validator.isAlphanumeric("sample", "ar-MA");
    result = validator.isAlphanumeric("sample", "ar-QA");
    result = validator.isAlphanumeric("sample", "ar-QM");
    result = validator.isAlphanumeric("sample", "ar-SA");
    result = validator.isAlphanumeric("sample", "ar-SD");
    result = validator.isAlphanumeric("sample", "ar-SY");
    result = validator.isAlphanumeric("sample", "ar-TN");
    result = validator.isAlphanumeric("sample", "ar-YE");
    result = validator.isAlphanumeric("sample", "az-AZ");
    result = validator.isAlphanumeric("sample", "bg-BG");
    result = validator.isAlphanumeric("sample", "bn");
    result = validator.isAlphanumeric("sample", "bn-BD");
    result = validator.isAlphanumeric("sample", "bn-IN");
    result = validator.isAlphanumeric("sample", "cs-CZ");
    result = validator.isAlphanumeric("sample", "da-DK");
    result = validator.isAlphanumeric("sample", "de-DE");
    result = validator.isAlphanumeric("sample", "el-GR");
    result = validator.isAlphanumeric("sample", "en-AU");
    result = validator.isAlphanumeric("sample", "en-GB");
    result = validator.isAlphanumeric("sample", "en-HK");
    result = validator.isAlphanumeric("sample", "en-IN");
    result = validator.isAlphanumeric("sample", "en-NZ");
    result = validator.isAlphanumeric("sample", "en-US");
    result = validator.isAlphanumeric("sample", "en-ZA");
    result = validator.isAlphanumeric("sample", "en-ZM");
    result = validator.isAlphanumeric("sample", "eo");
    result = validator.isAlphanumeric("sample", "es-ES");
    result = validator.isAlphanumeric("sample", "fa");
    result = validator.isAlphanumeric("sample", "fa-AF");
    result = validator.isAlphanumeric("sample", "fa-IR");
    result = validator.isAlphanumeric("sample", "fi-FI");
    result = validator.isAlphanumeric("sample", "fr-CA");
    result = validator.isAlphanumeric("sample", "fr-FR");
    result = validator.isAlphanumeric("sample", "gu-IN");
    result = validator.isAlphanumeric("sample", "he");
    result = validator.isAlphanumeric("sample", "hi-IN");
    result = validator.isAlphanumeric("sample", "hu-HU");
    result = validator.isAlphanumeric("sample", "it-IT");
    result = validator.isAlphanumeric("sample", "ja-JP");
    result = validator.isAlphanumeric("sample", "kk-KZ");
    result = validator.isAlphanumeric("sample", "kn-IN");
    result = validator.isAlphanumeric("sample", "ko-KR");
    result = validator.isAlphanumeric("sample", "ku-IQ");
    result = validator.isAlphanumeric("sample", "ml-IN");
    result = validator.isAlphanumeric("sample", "nb-NO");
    result = validator.isAlphanumeric("sample", "nl-NL");
    result = validator.isAlphanumeric("sample", "nn-NO");
    result = validator.isAlphanumeric("sample", "or-IN");
    result = validator.isAlphanumeric("sample", "pa-IN");
    result = validator.isAlphanumeric("sample", "pl-PL");
    result = validator.isAlphanumeric("sample", "pl-Pl");
    result = validator.isAlphanumeric("sample", "pt-BR");
    result = validator.isAlphanumeric("sample", "pt-PT");
    result = validator.isAlphanumeric("sample", "ru-RU");
    result = validator.isAlphanumeric("sample", "si-LK");
    result = validator.isAlphanumeric("sample", "sl-SI");
    result = validator.isAlphanumeric("sample", "sk-SK");
    result = validator.isAlphanumeric("sample", "sr-RS");
    result = validator.isAlphanumeric("sample", "sr-RS@latin");
    result = validator.isAlphanumeric("sample", "sv-SE");
    result = validator.isAlphanumeric("sample", "ta-IN");
    result = validator.isAlphanumeric("sample", "te-IN");
    result = validator.isAlphanumeric("sample", "th-TH");
    result = validator.isAlphanumeric("sample", "tr-TR");
    result = validator.isAlphanumeric("sample", "uk-UA");
    result = validator.isAlphanumeric("sample", "vi-VN");
    result = validator.isAlphanumeric("sample", undefined, { ignore: /[\s!?]/g });
    result = validator.isAlphanumeric("sample", "fr-FR", { ignore: /[\s!?]/g });
    result = validator.isAlphanumeric("sample", "fr-FR", { ignore: " !?" });

    result = validator.isAscii("sample");

    result = validator.isBase32("sample");
    result = validator.isBase32("sample", {});
    result = validator.isBase32("sample", { crockford: true });

    result = validator.isBase58("sample");

    result = validator.isBase64("sample");
    result = validator.isBase64("sample", {});
    result = validator.isBase64("sample", { urlSafe: false });
    result = validator.isBase64("sample", { urlSafe: true });
    result = validator.isBase64("sample", { padding: false });
    result = validator.isBase64("sample", { padding: true });
    result = validator.isBase64("sample", { urlSafe: false, padding: false });
    result = validator.isBase64("sample", { urlSafe: false, padding: true });
    result = validator.isBase64("sample", { urlSafe: true, padding: false });
    result = validator.isBase64("sample", { urlSafe: true, padding: true });

    result = validator.isBefore("sample");
    result = validator.isBefore("sample", new Date().toString());
    result = validator.isBefore("sample", {} satisfies IsBeforeOptions);
    result = validator.isBefore("sample", { comparisonDate: undefined });
    result = validator.isBefore("sample", { comparisonDate: new Date().toString() });

    result = validator.isIBAN("sample");
    result = validator.isIBAN("sample", {});
    result = validator.isIBAN("sample", { whitelist: ["AD"], blacklist: ["AD"] });
    result = validator.isIBAN("sample", { whitelist: ["AE"], blacklist: ["AE"] });
    result = validator.isIBAN("sample", { whitelist: ["AL"], blacklist: ["AL"] });
    result = validator.isIBAN("sample", { whitelist: ["AT"], blacklist: ["AT"] });
    result = validator.isIBAN("sample", { whitelist: ["AZ"], blacklist: ["AZ"] });
    result = validator.isIBAN("sample", { whitelist: ["BA"], blacklist: ["BA"] });
    result = validator.isIBAN("sample", { whitelist: ["BE"], blacklist: ["BE"] });
    result = validator.isIBAN("sample", { whitelist: ["BG"], blacklist: ["BG"] });
    result = validator.isIBAN("sample", { whitelist: ["BH"], blacklist: ["BH"] });
    result = validator.isIBAN("sample", { whitelist: ["BR"], blacklist: ["BR"] });
    result = validator.isIBAN("sample", { whitelist: ["BY"], blacklist: ["BY"] });
    result = validator.isIBAN("sample", { whitelist: ["CH"], blacklist: ["CH"] });
    result = validator.isIBAN("sample", { whitelist: ["CR"], blacklist: ["CR"] });
    result = validator.isIBAN("sample", { whitelist: ["CY"], blacklist: ["CY"] });
    result = validator.isIBAN("sample", { whitelist: ["CZ"], blacklist: ["CZ"] });
    result = validator.isIBAN("sample", { whitelist: ["DE"], blacklist: ["DE"] });
    result = validator.isIBAN("sample", { whitelist: ["DK"], blacklist: ["DK"] });
    result = validator.isIBAN("sample", { whitelist: ["DO"], blacklist: ["DO"] });
    result = validator.isIBAN("sample", { whitelist: ["DZ"], blacklist: ["DZ"] });
    result = validator.isIBAN("sample", { whitelist: ["EE"], blacklist: ["EE"] });
    result = validator.isIBAN("sample", { whitelist: ["EG"], blacklist: ["EG"] });
    result = validator.isIBAN("sample", { whitelist: ["ES"], blacklist: ["ES"] });
    result = validator.isIBAN("sample", { whitelist: ["FI"], blacklist: ["FI"] });
    result = validator.isIBAN("sample", { whitelist: ["FO"], blacklist: ["FO"] });
    result = validator.isIBAN("sample", { whitelist: ["FR"], blacklist: ["FR"] });
    result = validator.isIBAN("sample", { whitelist: ["GB"], blacklist: ["GB"] });
    result = validator.isIBAN("sample", { whitelist: ["GE"], blacklist: ["GE"] });
    result = validator.isIBAN("sample", { whitelist: ["GI"], blacklist: ["GI"] });
    result = validator.isIBAN("sample", { whitelist: ["GL"], blacklist: ["GL"] });
    result = validator.isIBAN("sample", { whitelist: ["GR"], blacklist: ["GR"] });
    result = validator.isIBAN("sample", { whitelist: ["GT"], blacklist: ["GT"] });
    result = validator.isIBAN("sample", { whitelist: ["HR"], blacklist: ["HR"] });
    result = validator.isIBAN("sample", { whitelist: ["HU"], blacklist: ["HU"] });
    result = validator.isIBAN("sample", { whitelist: ["IE"], blacklist: ["IE"] });
    result = validator.isIBAN("sample", { whitelist: ["IL"], blacklist: ["IL"] });
    result = validator.isIBAN("sample", { whitelist: ["IQ"], blacklist: ["IQ"] });
    result = validator.isIBAN("sample", { whitelist: ["IR"], blacklist: ["IR"] });
    result = validator.isIBAN("sample", { whitelist: ["IS"], blacklist: ["IS"] });
    result = validator.isIBAN("sample", { whitelist: ["IT"], blacklist: ["IT"] });
    result = validator.isIBAN("sample", { whitelist: ["JO"], blacklist: ["JO"] });
    result = validator.isIBAN("sample", { whitelist: ["KW"], blacklist: ["KW"] });
    result = validator.isIBAN("sample", { whitelist: ["KZ"], blacklist: ["KZ"] });
    result = validator.isIBAN("sample", { whitelist: ["LB"], blacklist: ["LB"] });
    result = validator.isIBAN("sample", { whitelist: ["LC"], blacklist: ["LC"] });
    result = validator.isIBAN("sample", { whitelist: ["LI"], blacklist: ["LI"] });
    result = validator.isIBAN("sample", { whitelist: ["LT"], blacklist: ["LT"] });
    result = validator.isIBAN("sample", { whitelist: ["LU"], blacklist: ["LU"] });
    result = validator.isIBAN("sample", { whitelist: ["LV"], blacklist: ["LV"] });
    result = validator.isIBAN("sample", { whitelist: ["MA"], blacklist: ["MA"] });
    result = validator.isIBAN("sample", { whitelist: ["MC"], blacklist: ["MC"] });
    result = validator.isIBAN("sample", { whitelist: ["MD"], blacklist: ["MD"] });
    result = validator.isIBAN("sample", { whitelist: ["ME"], blacklist: ["ME"] });
    result = validator.isIBAN("sample", { whitelist: ["MK"], blacklist: ["MK"] });
    result = validator.isIBAN("sample", { whitelist: ["MR"], blacklist: ["MR"] });
    result = validator.isIBAN("sample", { whitelist: ["MT"], blacklist: ["MT"] });
    result = validator.isIBAN("sample", { whitelist: ["MU"], blacklist: ["MU"] });
    result = validator.isIBAN("sample", { whitelist: ["MZ"], blacklist: ["MZ"] });
    result = validator.isIBAN("sample", { whitelist: ["NL"], blacklist: ["NL"] });
    result = validator.isIBAN("sample", { whitelist: ["NO"], blacklist: ["NO"] });
    result = validator.isIBAN("sample", { whitelist: ["PK"], blacklist: ["PK"] });
    result = validator.isIBAN("sample", { whitelist: ["PL"], blacklist: ["PL"] });
    result = validator.isIBAN("sample", { whitelist: ["PS"], blacklist: ["PS"] });
    result = validator.isIBAN("sample", { whitelist: ["PT"], blacklist: ["PT"] });
    result = validator.isIBAN("sample", { whitelist: ["QA"], blacklist: ["QA"] });
    result = validator.isIBAN("sample", { whitelist: ["RO"], blacklist: ["RO"] });
    result = validator.isIBAN("sample", { whitelist: ["RS"], blacklist: ["RS"] });
    result = validator.isIBAN("sample", { whitelist: ["SA"], blacklist: ["SA"] });
    result = validator.isIBAN("sample", { whitelist: ["SC"], blacklist: ["SC"] });
    result = validator.isIBAN("sample", { whitelist: ["SE"], blacklist: ["SE"] });
    result = validator.isIBAN("sample", { whitelist: ["SI"], blacklist: ["SI"] });
    result = validator.isIBAN("sample", { whitelist: ["SK"], blacklist: ["SK"] });
    result = validator.isIBAN("sample", { whitelist: ["SM"], blacklist: ["SM"] });
    result = validator.isIBAN("sample", { whitelist: ["SV"], blacklist: ["SV"] });
    result = validator.isIBAN("sample", { whitelist: ["TL"], blacklist: ["TL"] });
    result = validator.isIBAN("sample", { whitelist: ["TN"], blacklist: ["TN"] });
    result = validator.isIBAN("sample", { whitelist: ["TR"], blacklist: ["TR"] });
    result = validator.isIBAN("sample", { whitelist: ["UA"], blacklist: ["UA"] });
    result = validator.isIBAN("sample", { whitelist: ["VA"], blacklist: ["VA"] });
    result = validator.isIBAN("sample", { whitelist: ["VG"], blacklist: ["VG"] });
    result = validator.isIBAN("sample", { whitelist: ["XK"], blacklist: ["XK"] });

    result = validator.isBIC("SBICKEN1345");

    result = validator.isBoolean("sample");

    result = validator.isByteLength("sample");
    result = validator.isByteLength("sample", {});
    result = validator.isByteLength("sample", { min: 16, max: 64 } satisfies IsByteLengthOptions);
    result = validator.isByteLength("sample", 16);
    result = validator.isByteLength("sample", 16, 64);
    // Both overloads happen to allow using exactly two argument, [str, number] & [str, object]
    // Hence if 2nd arg is of union type `number | object`, typechecking can pass.
    result = validator.isByteLength("sample", result ? 16 : { min: 16 });
    // @ts-expect-error
    // Using 3rd arg here is problematic, without first ensuring that the 2nd argument is a number.
    result = validator.isByteLength("sample", result ? 16 : { min: 16 }, 64);

    const isCreditCardOptions: validator.IsCreditCardOptions = {};
    result = validator.isCreditCard("sample"); // $ExpectType boolean
    result = validator.isCreditCard("sample", isCreditCardOptions); // $ExpectType boolean

    const isCurrencyOptions: validator.IsCurrencyOptions = {};
    result = validator.isCurrency("sample");
    result = validator.isCurrency("sample", isCurrencyOptions);

    result = validator.isEthereumAddress("sample");

    result = validator.isBtcAddress("sample");

    result = validator.isDataURI("sample");

    result = validator.isDate("sample");
    result = validator.isDate("sample", "YYYY/MM/DD");
    result = validator.isDate("sample", {} satisfies IsDateOptions);
    result = validator.isDate("sample", { format: "YYYY/MM/DD", delimiters: ["/", "-"], strictMode: false });
    validator.isDate("sample", { strictMode: true }); // $ExpectType boolean
    validator.isDate("sample", { strictMode: false }); // $ExpectType boolean
    validator.isDate("sample", { strictMode: result }); // $ExpectType boolean

    result = validator.isDate(new Date());
    result = validator.isDate(new Date(), "YYYY/MM/DD");
    result = validator.isDate(new Date(), {} satisfies IsDateOptions);
    result = validator.isDate(new Date(), { format: "YYYY/MM/DD", delimiters: ["/", "-"], strictMode: false });
    // If options.strictMode is known to be true in compile time, we return false.
    validator.isDate(new Date(), { strictMode: true }); // $ExpectType false
    // If options.strictMode is false or unknown in compile time, we return a boolean type as fallback
    validator.isDate(new Date(), { strictMode: false }); // $ExpectType boolean
    validator.isDate(new Date(), { strictMode: result }); // $ExpectType boolean
    // Let's test for union type as well.
    result = validator.isDate(
        result ? "sample" : new Date(),
        result ? "YYYY/MM/DD" : { format: "YYYY/MM/DD", delimiters: ["/", "-"], strictMode: false },
    );

    const isDecimalOptions: validator.IsDecimalOptions = {};
    result = validator.isDecimal("sample");
    result = validator.isDecimal("sample", isDecimalOptions);
    result = validator.isDecimal("sample", {});
    result = validator.isDecimal("sample", { force_decimal: true, decimal_digits: "1," });
    result = validator.isDecimal("sample", { locale: "en-US" });
    result = validator.isDecimal("sample", { locale: "ar" });
    result = validator.isDecimal("sample", { locale: "en-AU" });
    result = validator.isDecimal("sample", { locale: "en-GB" });
    result = validator.isDecimal("sample", { locale: "en-HK" });
    result = validator.isDecimal("sample", { locale: "en-IN" });
    result = validator.isDecimal("sample", { locale: "en-NZ" });
    result = validator.isDecimal("sample", { locale: "en-ZA" });
    result = validator.isDecimal("sample", { locale: "en-ZM" });
    result = validator.isDecimal("sample", { locale: "ar-AE" });
    result = validator.isDecimal("sample", { locale: "ar-BH" });
    result = validator.isDecimal("sample", { locale: "ar-DZ" });
    result = validator.isDecimal("sample", { locale: "ar-EG" });
    result = validator.isDecimal("sample", { locale: "ar-IQ" });
    result = validator.isDecimal("sample", { locale: "ar-JO" });
    result = validator.isDecimal("sample", { locale: "ar-KW" });
    result = validator.isDecimal("sample", { locale: "ar-LB" });
    result = validator.isDecimal("sample", { locale: "ar-LY" });
    result = validator.isDecimal("sample", { locale: "ar-MA" });
    result = validator.isDecimal("sample", { locale: "ar-QM" });
    result = validator.isDecimal("sample", { locale: "ar-QA" });
    result = validator.isDecimal("sample", { locale: "ar-SA" });
    result = validator.isDecimal("sample", { locale: "ar-SD" });
    result = validator.isDecimal("sample", { locale: "ar-SY" });
    result = validator.isDecimal("sample", { locale: "ar-TN" });
    result = validator.isDecimal("sample", { locale: "ar-YE" });
    result = validator.isDecimal("sample", { locale: "fa-IR" });
    result = validator.isDecimal("sample", { locale: "fa-AF" });
    result = validator.isDecimal("sample", { locale: "bn-BD" });
    result = validator.isDecimal("sample", { locale: "bn-IN" });
    result = validator.isDecimal("sample", { locale: "bg-BG" });
    result = validator.isDecimal("sample", { locale: "cs-CZ" });
    result = validator.isDecimal("sample", { locale: "da-DK" });
    result = validator.isDecimal("sample", { locale: "de-DE" });
    result = validator.isDecimal("sample", { locale: "el-GR" });
    result = validator.isDecimal("sample", { locale: "eo" });
    result = validator.isDecimal("sample", { locale: "es-ES" });
    result = validator.isDecimal("sample", { locale: "fr-CA" });
    result = validator.isDecimal("sample", { locale: "fr-FR" });
    result = validator.isDecimal("sample", { locale: "gu-IN" });
    result = validator.isDecimal("sample", { locale: "hi-IN" });
    result = validator.isDecimal("sample", { locale: "hu-HU" });
    result = validator.isDecimal("sample", { locale: "id-ID" });
    result = validator.isDecimal("sample", { locale: "it-IT" });
    result = validator.isDecimal("sample", { locale: "kk-KZ" });
    result = validator.isDecimal("sample", { locale: "kn-IN" });
    result = validator.isDecimal("sample", { locale: "ku-IQ" });
    result = validator.isDecimal("sample", { locale: "ml-IN" });
    result = validator.isDecimal("sample", { locale: "nb-NO" });
    result = validator.isDecimal("sample", { locale: "nl-NL" });
    result = validator.isDecimal("sample", { locale: "nn-NO" });
    result = validator.isDecimal("sample", { locale: "or-IN" });
    result = validator.isDecimal("sample", { locale: "pa-IN" });
    result = validator.isDecimal("sample", { locale: "pl-PL" });
    result = validator.isDecimal("sample", { locale: "pt-PT" });
    result = validator.isDecimal("sample", { locale: "ru-RU" });
    result = validator.isDecimal("sample", { locale: "si-LK" });
    result = validator.isDecimal("sample", { locale: "sl-SI" });
    result = validator.isDecimal("sample", { locale: "sr-RS" });
    result = validator.isDecimal("sample", { locale: "sr-RS@latin" });
    result = validator.isDecimal("sample", { locale: "sv-SE" });
    result = validator.isDecimal("sample", { locale: "ta-IN" });
    result = validator.isDecimal("sample", { locale: "te-IN" });
    result = validator.isDecimal("sample", { locale: "tr-TR" });
    result = validator.isDecimal("sample", { locale: "uk-UA" });
    result = validator.isDecimal("sample", { locale: "vi-VN" });
    result = validator.isDecimal("sample", { locale: "pt-BR" });
    result = validator.isDecimal("sample", { locale: "pl-Pl" });

    result = validator.isDivisibleBy("sample", 2);

    const isEmailOptionsWithAllowDisplayName: validator.IsEmailOptions = {
        allow_display_name: true,
    };

    const isEmailOptionsWithRequireDisplayName: validator.IsEmailOptions = {
        require_display_name: true,
    };

    const isEmailOptionsWithAllowUtf8LocalPart: validator.IsEmailOptions = {
        allow_utf8_local_part: true,
    };

    const isEmailOptionsWithRequiredTld: validator.IsEmailOptions = {
        require_tld: true,
    };

    const isEmailOptionsWitIgnoreMaxLength: validator.IsEmailOptions = {
        ignore_max_length: true,
    };

    const isEmailOptionsWithAllowIpDomain: validator.IsEmailOptions = {
        allow_ip_domain: true,
    };

    const isEmailOptionsWithDomainSpecificValidation: validator.IsEmailOptions = {
        domain_specific_validation: true,
    };

    const isEmailOptionsWithAllowUnderscores: validator.IsEmailOptions = {
        allow_underscores: true,
    };

    const isEmailOptionsWithBlacklistedHosts: validator.IsEmailOptions = {
        host_blacklist: ["domain", /^([a-z0-9\-]+[.])*example[.]com$/],
    };

    const isEmailOptionsWithWhitelistedHosts: validator.IsEmailOptions = {
        host_whitelist: ["domain", /^([a-z0-9\-]+[.])*example[.]com$/],
    };

    const isEmailOptionsWithBlacklistedCharacters: validator.IsEmailOptions = {
        blacklisted_chars: "sample",
    };

    result = validator.isEmail("sample");
    result = validator.isEmail("sample", isEmailOptionsWithAllowDisplayName);
    result = validator.isEmail("sample", isEmailOptionsWithRequireDisplayName);
    result = validator.isEmail("sample", isEmailOptionsWithAllowUtf8LocalPart);
    result = validator.isEmail("sample", isEmailOptionsWithRequiredTld);
    result = validator.isEmail("sample", isEmailOptionsWitIgnoreMaxLength);
    result = validator.isEmail("sample", isEmailOptionsWithAllowIpDomain);
    result = validator.isEmail("sample", isEmailOptionsWithDomainSpecificValidation);
    result = validator.isEmail("sample", isEmailOptionsWithAllowUnderscores);
    result = validator.isEmail("sample", isEmailOptionsWithBlacklistedHosts);
    result = validator.isEmail("sample", isEmailOptionsWithBlacklistedCharacters);
    result = validator.isEmail("sample", isEmailOptionsWithWhitelistedHosts);

    const isEmptyOptions: validator.IsEmptyOptions = {};
    result = validator.isEmpty("sample");
    result = validator.isEmpty("sample", isEmptyOptions);

    result = validator.isFQDN("sample");
    result = validator.isFQDN("sample", {});
    result = validator.isFQDN(
        "sample",
        {
            require_tld: true,
            allow_underscores: true,
            allow_trailing_dot: true,
            allow_numeric_tld: true,
            allow_wildcard: true,
            ignore_max_length: true,
        } satisfies IsFQDNOptions,
    );

    const isFloatOptions: validator.IsFloatOptions = {};
    result = validator.isFloat("sample");
    result = validator.isFloat("sample", isFloatOptions);
    result = validator.isFloat("sample", {});
    result = validator.isFloat("sample", { min: -2, gt: -3, max: 2, lt: 3 });
    result = validator.isFloat("sample", { locale: "en-US" });
    result = validator.isFloat("sample", { locale: "ar" });
    result = validator.isFloat("sample", { locale: "en-AU" });
    result = validator.isFloat("sample", { locale: "en-GB" });
    result = validator.isFloat("sample", { locale: "en-HK" });
    result = validator.isFloat("sample", { locale: "en-IN" });
    result = validator.isFloat("sample", { locale: "en-NZ" });
    result = validator.isFloat("sample", { locale: "en-ZA" });
    result = validator.isFloat("sample", { locale: "en-ZM" });
    result = validator.isFloat("sample", { locale: "ar-AE" });
    result = validator.isFloat("sample", { locale: "ar-BH" });
    result = validator.isFloat("sample", { locale: "ar-DZ" });
    result = validator.isFloat("sample", { locale: "ar-EG" });
    result = validator.isFloat("sample", { locale: "ar-IQ" });
    result = validator.isFloat("sample", { locale: "ar-JO" });
    result = validator.isFloat("sample", { locale: "ar-KW" });
    result = validator.isFloat("sample", { locale: "ar-LB" });
    result = validator.isFloat("sample", { locale: "ar-LY" });
    result = validator.isFloat("sample", { locale: "ar-MA" });
    result = validator.isFloat("sample", { locale: "ar-QM" });
    result = validator.isFloat("sample", { locale: "ar-QA" });
    result = validator.isFloat("sample", { locale: "ar-SA" });
    result = validator.isFloat("sample", { locale: "ar-SD" });
    result = validator.isFloat("sample", { locale: "ar-SY" });
    result = validator.isFloat("sample", { locale: "ar-TN" });
    result = validator.isFloat("sample", { locale: "ar-YE" });
    result = validator.isFloat("sample", { locale: "fa-IR" });
    result = validator.isFloat("sample", { locale: "fa-AF" });
    result = validator.isFloat("sample", { locale: "bn-BD" });
    result = validator.isFloat("sample", { locale: "bn-IN" });
    result = validator.isFloat("sample", { locale: "bg-BG" });
    result = validator.isFloat("sample", { locale: "cs-CZ" });
    result = validator.isFloat("sample", { locale: "da-DK" });
    result = validator.isFloat("sample", { locale: "de-DE" });
    result = validator.isFloat("sample", { locale: "el-GR" });
    result = validator.isFloat("sample", { locale: "eo" });
    result = validator.isFloat("sample", { locale: "es-ES" });
    result = validator.isFloat("sample", { locale: "fr-CA" });
    result = validator.isFloat("sample", { locale: "fr-FR" });
    result = validator.isFloat("sample", { locale: "gu-IN" });
    result = validator.isFloat("sample", { locale: "hi-IN" });
    result = validator.isFloat("sample", { locale: "hu-HU" });
    result = validator.isFloat("sample", { locale: "id-ID" });
    result = validator.isFloat("sample", { locale: "it-IT" });
    result = validator.isFloat("sample", { locale: "kk-KZ" });
    result = validator.isFloat("sample", { locale: "kn-IN" });
    result = validator.isFloat("sample", { locale: "ku-IQ" });
    result = validator.isFloat("sample", { locale: "ml-IN" });
    result = validator.isFloat("sample", { locale: "nb-NO" });
    result = validator.isFloat("sample", { locale: "nl-NL" });
    result = validator.isFloat("sample", { locale: "nn-NO" });
    result = validator.isFloat("sample", { locale: "or-IN" });
    result = validator.isFloat("sample", { locale: "pa-IN" });
    result = validator.isFloat("sample", { locale: "pl-PL" });
    result = validator.isFloat("sample", { locale: "pt-PT" });
    result = validator.isFloat("sample", { locale: "ru-RU" });
    result = validator.isFloat("sample", { locale: "si-LK" });
    result = validator.isFloat("sample", { locale: "sl-SI" });
    result = validator.isFloat("sample", { locale: "sr-RS" });
    result = validator.isFloat("sample", { locale: "sr-RS@latin" });
    result = validator.isFloat("sample", { locale: "sv-SE" });
    result = validator.isFloat("sample", { locale: "ta-IN" });
    result = validator.isFloat("sample", { locale: "te-IN" });
    result = validator.isFloat("sample", { locale: "tr-TR" });
    result = validator.isFloat("sample", { locale: "uk-UA" });
    result = validator.isFloat("sample", { locale: "vi-VN" });
    result = validator.isFloat("sample", { locale: "pt-BR" });
    result = validator.isFloat("sample", { locale: "pl-Pl" });

    result = validator.isFullWidth("sample");

    result = validator.isHalfWidth("sample");

    result = validator.isHash("sample", "md4");
    result = validator.isHash("sample", "md5");
    result = validator.isHash("sample", "sha1");
    result = validator.isHash("sample", "sha256");
    result = validator.isHash("sample", "sha384");
    result = validator.isHash("sample", "sha512");
    result = validator.isHash("sample", "ripemd128");
    result = validator.isHash("sample", "ripemd160");
    result = validator.isHash("sample", "tiger128");
    result = validator.isHash("sample", "tiger160");
    result = validator.isHash("sample", "tiger192");
    result = validator.isHash("sample", "crc32");
    result = validator.isHash("sample", "crc32b");

    result = validator.isHexColor("sample");

    result = validator.isHSL("sample");

    result = validator.isRgbColor("sample");
    result = validator.isRgbColor("sample", true);
    result = validator.isRgbColor("sample", {});
    result = validator.isRgbColor(
        "sample",
        { includePercentValues: true, allowSpaces: true } satisfies IsRgbColorOptions,
    );

    result = validator.isHexadecimal("sample");

    result = validator.isIdentityCard("sample", "ar-LY");
    result = validator.isIdentityCard("sample", "ar-TN");
    result = validator.isIdentityCard("sample", "ES");
    result = validator.isIdentityCard("sample", "FI");
    result = validator.isIdentityCard("sample", "he-IL");
    result = validator.isIdentityCard("sample", "IN");
    result = validator.isIdentityCard("sample", "IR");
    result = validator.isIdentityCard("sample", "IT");
    result = validator.isIdentityCard("sample", "LK");
    result = validator.isIdentityCard("sample", "NO");
    result = validator.isIdentityCard("sample", "PK");
    result = validator.isIdentityCard("sample", "PL");
    result = validator.isIdentityCard("sample", "TH");
    result = validator.isIdentityCard("sample", "zh-CN");
    result = validator.isIdentityCard("sample", "zh-HK");
    result = validator.isIdentityCard("sample", "zh-TW");

    result = validator.isIP("sample");
    result = validator.isIP("sample", "4" satisfies IPVersion);
    result = validator.isIP("sample", "6");
    result = validator.isIP("sample", 4);
    result = validator.isIP("sample", 6);
    result = validator.isIP("sample", {});
    result = validator.isIP("sample", { version: "4" } satisfies IsIPOptions);
    result = validator.isIP("sample", { version: "6" });
    result = validator.isIP("sample", { version: 4 });
    result = validator.isIP("sample", { version: 6 });
    result = validator.isIP("sample", result ? 6 : { version: 6 });

    result = validator.isIPRange("sample");
    result = validator.isIPRange("sample", "6");

    result = validator.isISBN("sample");
    result = validator.isISBN("sample", "13");

    result = validator.isEAN("sample");

    const isISSNOptions: validator.IsISSNOptions = {
        case_sensitive: true,
        require_hyphen: true,
    };
    result = validator.isISSN("sample");
    result = validator.isISSN("sample", isISSNOptions);

    result = validator.isISIN("sample");

    result = validator.isISO15924("sample");

    const isISO8601Options: validator.IsISO8601Options = {
        strict: true,
    };
    result = validator.isISO8601("sample");
    result = validator.isISO8601("sample", isISO8601Options);

    result = validator.isISO31661Alpha2("sample");
    result = validator.isISO31661Alpha3("sample");
    result = validator.isISO31661Numeric("sample");

    result = validator.isISO6391("sample");

    result = validator.isISRC("sample");

    result = validator.isIn("sample", []);

    const isIMEIOptions: validator.IsIMEIOptions = {};
    result = validator.isIMEI("sample");
    result = validator.isIMEI("sample", isIMEIOptions);

    const isIntOptions: validator.IsIntOptions = {};
    result = validator.isInt("sample");
    result = validator.isInt("sample", isIntOptions);

    result = validator.isJSON("sample");
    result = validator.isJSON("sample", {});
    result = validator.isJSON("sample", { allow_primitives: true });

    result = validator.isLatLong("sample");
    result = validator.isLatLong("sample", {});
    result = validator.isLatLong("sample", { checkDMS: true } satisfies IsLatLongOptions);

    result = validator.isLength("sample");
    result = validator.isLength("sample", {});
    result = validator.isLength("sample", { min: 0, max: 3, discreteLengths: [1, 2] } satisfies IsLengthOptions);
    result = validator.isLength("sample", 0);
    result = validator.isLength("sample", 0, 3);
    // Both overloads happen to allow using exactly two argument, [str, number] & [str, object]
    // Hence if 2nd arg is of union type `number | object`, typechecking can pass.
    result = validator.isLength("sample", result ? 0 : { min: 0, max: 3 });
    // @ts-expect-error
    // Using 3rd arg here is problematic, without first ensuring that the 2nd argument is a number.
    result = validator.isLength("sample", result ? 0 : { min: 0, max: 3 }, 3);

    result = validator.isLicensePlate("sample", "cs-CZ" satisfies validator.LicensePlateLocale);
    result = validator.isLicensePlate("sample", "de-DE");
    result = validator.isLicensePlate("sample", "de-LI");
    result = validator.isLicensePlate("sample", "en-IN");
    result = validator.isLicensePlate("sample", "en-SG");
    result = validator.isLicensePlate("sample", "es-AR");
    result = validator.isLicensePlate("sample", "fi-FI");
    result = validator.isLicensePlate("sample", "hu-HU");
    result = validator.isLicensePlate("sample", "pt-BR");
    result = validator.isLicensePlate("sample", "pt-PT");
    result = validator.isLicensePlate("sample", "sq-AL");
    result = validator.isLicensePlate("sample", "sv-SE");
    result = validator.isLicensePlate("sample", "en-PK");
    result = validator.isLicensePlate("sample", "any");
    // $ExpectType unknown
    validator.isLicensePlate("sample", "");

    result = validator.isLocale("sample");

    result = validator.isLowercase("sample");

    result = validator.isLuhnNumber("sample");

    result = validator.isMACAddress("sample", { no_separators: true, eui: "48" });
    result = validator.isMACAddress("sample", { no_separators: true, eui: "64" });
    result = validator.isMACAddress("sample", { no_separators: true });
    result = validator.isMACAddress("sample", { no_colons: true });
    result = validator.isMACAddress("sample");

    result = validator.isMD5("sample");

    result = validator.isMimeType("sample");

    const isMobilePhoneOptions: validator.IsMobilePhoneOptions = {
        strictMode: true,
    };
    result = validator.isMobilePhone("sample", "any", isMobilePhoneOptions);
    result = validator.isMobilePhone("sample", "am-AM");
    result = validator.isMobilePhone("sample", "ar-AE");
    result = validator.isMobilePhone("sample", "ar-BH");
    result = validator.isMobilePhone("sample", "ar-DZ");
    result = validator.isMobilePhone("sample", "ar-LB");
    result = validator.isMobilePhone("sample", "ar-EG");
    result = validator.isMobilePhone("sample", "ar-IQ");
    result = validator.isMobilePhone("sample", "ar-JO");
    result = validator.isMobilePhone("sample", "ar-KW");
    result = validator.isMobilePhone("sample", "ar-LY");
    result = validator.isMobilePhone("sample", "ar-MA");
    result = validator.isMobilePhone("sample", "ar-OM");
    result = validator.isMobilePhone("sample", "ar-PS");
    result = validator.isMobilePhone("sample", "ar-SA");
    result = validator.isMobilePhone("sample", "ar-SD");
    result = validator.isMobilePhone("sample", "ar-SY");
    result = validator.isMobilePhone("sample", "ar-TN");
    result = validator.isMobilePhone("sample", "az-AZ");
    result = validator.isMobilePhone("sample", "ar-QA");
    result = validator.isMobilePhone("sample", "bs-BA");
    result = validator.isMobilePhone("sample", "be-BY");
    result = validator.isMobilePhone("sample", "bg-BG");
    result = validator.isMobilePhone("sample", "bn-BD");
    result = validator.isMobilePhone("sample", "ca-AD");
    result = validator.isMobilePhone("sample", "cs-CZ");
    result = validator.isMobilePhone("sample", "da-DK");
    result = validator.isMobilePhone("sample", "de-DE");
    result = validator.isMobilePhone("sample", "de-AT");
    result = validator.isMobilePhone("sample", "de-CH");
    result = validator.isMobilePhone("sample", "de-LU");
    result = validator.isMobilePhone("sample", "dv-MV");
    result = validator.isMobilePhone("sample", "el-GR");
    result = validator.isMobilePhone("sample", "el-CY");
    result = validator.isMobilePhone("sample", "en-AI");
    result = validator.isMobilePhone("sample", "en-AU");
    result = validator.isMobilePhone("sample", "en-AG");
    result = validator.isMobilePhone("sample", "en-BM");
    result = validator.isMobilePhone("sample", "en-BS");
    result = validator.isMobilePhone("sample", "en-GB");
    result = validator.isMobilePhone("sample", "en-GG");
    result = validator.isMobilePhone("sample", "en-GH");
    result = validator.isMobilePhone("sample", "en-GY");
    result = validator.isMobilePhone("sample", "en-HK");
    result = validator.isMobilePhone("sample", "en-MO");
    result = validator.isMobilePhone("sample", "en-IE");
    result = validator.isMobilePhone("sample", "en-IN");
    result = validator.isMobilePhone("sample", "en-JM");
    result = validator.isMobilePhone("sample", "en-KE");
    result = validator.isMobilePhone("sample", "fr-CF");
    result = validator.isMobilePhone("sample", "en-SS");
    result = validator.isMobilePhone("sample", "en-KI");
    result = validator.isMobilePhone("sample", "en-KN");
    result = validator.isMobilePhone("sample", "en-LS");
    result = validator.isMobilePhone("sample", "en-MT");
    result = validator.isMobilePhone("sample", "en-MU");
    result = validator.isMobilePhone("sample", "en-MW");
    result = validator.isMobilePhone("sample", "en-NA");
    result = validator.isMobilePhone("sample", "en-NG");
    result = validator.isMobilePhone("sample", "en-NZ");
    result = validator.isMobilePhone("sample", "en-PG");
    result = validator.isMobilePhone("sample", "en-PK");
    result = validator.isMobilePhone("sample", "en-PH");
    result = validator.isMobilePhone("sample", "en-RW");
    result = validator.isMobilePhone("sample", "en-SG");
    result = validator.isMobilePhone("sample", "en-SL");
    result = validator.isMobilePhone("sample", "en-TZ");
    result = validator.isMobilePhone("sample", "en-UG");
    result = validator.isMobilePhone("sample", "en-US");
    result = validator.isMobilePhone("sample", "en-ZA");
    result = validator.isMobilePhone("sample", "en-ZM");
    result = validator.isMobilePhone("sample", "en-ZW");
    result = validator.isMobilePhone("sample", "en-BW");
    result = validator.isMobilePhone("sample", "es-AR");
    result = validator.isMobilePhone("sample", "es-BO");
    result = validator.isMobilePhone("sample", "es-CO");
    result = validator.isMobilePhone("sample", "es-CL");
    result = validator.isMobilePhone("sample", "es-CR");
    result = validator.isMobilePhone("sample", "es-CU");
    result = validator.isMobilePhone("sample", "es-DO");
    result = validator.isMobilePhone("sample", "es-HN");
    result = validator.isMobilePhone("sample", "es-EC");
    result = validator.isMobilePhone("sample", "es-ES");
    result = validator.isMobilePhone("sample", "es-GT");
    result = validator.isMobilePhone("sample", "es-PE");
    result = validator.isMobilePhone("sample", "es-MX");
    result = validator.isMobilePhone("sample", "es-NI");
    result = validator.isMobilePhone("sample", "es-PA");
    result = validator.isMobilePhone("sample", "es-PY");
    result = validator.isMobilePhone("sample", "es-SV");
    result = validator.isMobilePhone("sample", "es-UY");
    result = validator.isMobilePhone("sample", "es-VE");
    result = validator.isMobilePhone("sample", "et-EE");
    result = validator.isMobilePhone("sample", "fa-IR");
    result = validator.isMobilePhone("sample", "fi-FI");
    result = validator.isMobilePhone("sample", "fj-FJ");
    result = validator.isMobilePhone("sample", "fo-FO");
    result = validator.isMobilePhone("sample", "fr-BF");
    result = validator.isMobilePhone("sample", "fr-BJ");
    result = validator.isMobilePhone("sample", "fr-CD");
    result = validator.isMobilePhone("sample", "fr-CM");
    result = validator.isMobilePhone("sample", "fr-FR");
    result = validator.isMobilePhone("sample", "fr-GF");
    result = validator.isMobilePhone("sample", "fr-GP");
    result = validator.isMobilePhone("sample", "fr-MQ");
    result = validator.isMobilePhone("sample", "fr-PF");
    result = validator.isMobilePhone("sample", "fr-RE");
    result = validator.isMobilePhone("sample", "fr-WF");
    result = validator.isMobilePhone("sample", "he-IL");
    result = validator.isMobilePhone("sample", "hu-HU");
    result = validator.isMobilePhone("sample", "id-ID");
    result = validator.isMobilePhone("sample", "ir-IR");
    result = validator.isMobilePhone("sample", "it-IT");
    result = validator.isMobilePhone("sample", "it-SM");
    result = validator.isMobilePhone("sample", "ja-JP");
    result = validator.isMobilePhone("sample", "ka-GE");
    result = validator.isMobilePhone("sample", "kk-KZ");
    result = validator.isMobilePhone("sample", "kl-GL");
    result = validator.isMobilePhone("sample", "ko-KR");
    result = validator.isMobilePhone("sample", "ky-KG");
    result = validator.isMobilePhone("sample", "lt-LT");
    result = validator.isMobilePhone("sample", "lv-LV");
    result = validator.isMobilePhone("sample", "mg-MG");
    result = validator.isMobilePhone("sample", "mn-MN");
    result = validator.isMobilePhone("sample", "my-MM");
    result = validator.isMobilePhone("sample", "ms-MY");
    result = validator.isMobilePhone("sample", "mz-MZ");
    result = validator.isMobilePhone("sample", "nb-NO");
    result = validator.isMobilePhone("sample", "ne-NP");
    result = validator.isMobilePhone("sample", "nl-BE");
    result = validator.isMobilePhone("sample", "nl-NL");
    result = validator.isMobilePhone("sample", "nl-AW");
    result = validator.isMobilePhone("sample", "nn-NO");
    result = validator.isMobilePhone("sample", "pl-PL");
    result = validator.isMobilePhone("sample", "pt-BR");
    result = validator.isMobilePhone("sample", "pt-PT");
    result = validator.isMobilePhone("sample", "pt-AO");
    result = validator.isMobilePhone("sample", "ro-MD");
    result = validator.isMobilePhone("sample", "ro-RO");
    result = validator.isMobilePhone("sample", "ru-RU");
    result = validator.isMobilePhone("sample", "si-LK");
    result = validator.isMobilePhone("sample", "sl-SI");
    result = validator.isMobilePhone("sample", "sk-SK");
    result = validator.isMobilePhone("sample", "so-SO");
    result = validator.isMobilePhone("sample", "sq-AL");
    result = validator.isMobilePhone("sample", "sr-RS");
    result = validator.isMobilePhone("sample", "sv-SE");
    result = validator.isMobilePhone("sample", "tg-TJ");
    result = validator.isMobilePhone("sample", "th-TH");
    result = validator.isMobilePhone("sample", "tr-TR");
    result = validator.isMobilePhone("sample", "tk-TM");
    result = validator.isMobilePhone("sample", "uk-UA");
    result = validator.isMobilePhone("sample", "uz-UZ");
    result = validator.isMobilePhone("sample", "vi-VN");
    result = validator.isMobilePhone("sample", "zh-CN");
    result = validator.isMobilePhone("sample", "zh-TW");
    result = validator.isMobilePhone("sample", "dz-BT");
    result = validator.isMobilePhone("sample", "ar-YE");
    result = validator.isMobilePhone("sample", "ar-EH");
    result = validator.isMobilePhone("sample", "fa-AF");
    result = validator.isMobilePhone("sample", "mk-MK");
    result = validator.isMobilePhone("sample", "en-CA");
    result = validator.isMobilePhone("sample", "fr-CA");
    result = validator.isMobilePhone("sample", "fr-BE");
    result = validator.isMobilePhone("sample", "zh-HK");
    result = validator.isMobilePhone("sample", "zh-MO");
    result = validator.isMobilePhone("sample", "ga-IE");
    result = validator.isMobilePhone("sample", "fr-CH");
    result = validator.isMobilePhone("sample", "it-CH");
    result = validator.isMobilePhone("sample", "any");
    result = validator.isMobilePhone("sample");
    result = validator.isMobilePhone("sample", ["pl-PL", "pt-PT"]);
    result = validator.isMobilePhone("sample", ["es-AR", "es-CO"]); // $ExpectType boolean

    result = validator.isMongoId("sample");

    result = validator.isMultibyte("sample");

    result = validator.isNumeric("sample");
    result = validator.isNumeric("+358", { no_symbols: true });
    result = validator.isNumeric("358,50", { locale: "pt-BR" });

    result = validator.isOctal("076543210");

    result = validator.isPassportNumber("sample", "US");
    const countryCode: string = "XX";
    result = validator.isPassportNumber("sample", countryCode);
    null! as Parameters<typeof validator.isPassportNumber>[1]; // $ExpectType PassportNumberLocale | (string & {})
    // @ts-expect-error
    result = validator.isPassportNumber("sample");

    result = validator.isPort("sample");

    result = validator.isPostalCode("sample", "AD");
    result = validator.isPostalCode("sample", "AT");
    result = validator.isPostalCode("sample", "AU");
    result = validator.isPostalCode("sample", "AZ");
    result = validator.isPostalCode("sample", "BA");
    result = validator.isPostalCode("sample", "BD");
    result = validator.isPostalCode("sample", "BE");
    result = validator.isPostalCode("sample", "BG");
    result = validator.isPostalCode("sample", "BR");
    result = validator.isPostalCode("sample", "BY");
    result = validator.isPostalCode("sample", "CA");
    result = validator.isPostalCode("sample", "CH");
    result = validator.isPostalCode("sample", "CN");
    result = validator.isPostalCode("sample", "CO");
    result = validator.isPostalCode("sample", "CZ");
    result = validator.isPostalCode("sample", "DE");
    result = validator.isPostalCode("sample", "DK");
    result = validator.isPostalCode("sample", "DO");
    result = validator.isPostalCode("sample", "DZ");
    result = validator.isPostalCode("sample", "EE");
    result = validator.isPostalCode("sample", "ES");
    result = validator.isPostalCode("sample", "FI");
    result = validator.isPostalCode("sample", "FR");
    result = validator.isPostalCode("sample", "GB");
    result = validator.isPostalCode("sample", "GR");
    result = validator.isPostalCode("sample", "HR");
    result = validator.isPostalCode("sample", "HT");
    result = validator.isPostalCode("sample", "HU");
    result = validator.isPostalCode("sample", "ID");
    result = validator.isPostalCode("sample", "IE");
    result = validator.isPostalCode("sample", "IL");
    result = validator.isPostalCode("sample", "IN");
    result = validator.isPostalCode("sample", "IR");
    result = validator.isPostalCode("sample", "IS");
    result = validator.isPostalCode("sample", "IT");
    result = validator.isPostalCode("sample", "JP");
    result = validator.isPostalCode("sample", "KE");
    result = validator.isPostalCode("sample", "KR");
    result = validator.isPostalCode("sample", "LI");
    result = validator.isPostalCode("sample", "LT");
    result = validator.isPostalCode("sample", "LU");
    result = validator.isPostalCode("sample", "LV");
    result = validator.isPostalCode("sample", "LK");
    result = validator.isPostalCode("sample", "MG");
    result = validator.isPostalCode("sample", "MX");
    result = validator.isPostalCode("sample", "MT");
    result = validator.isPostalCode("sample", "MY");
    result = validator.isPostalCode("sample", "NL");
    result = validator.isPostalCode("sample", "NO");
    result = validator.isPostalCode("sample", "NP");
    result = validator.isPostalCode("sample", "NZ");
    result = validator.isPostalCode("sample", "PK");
    result = validator.isPostalCode("sample", "PL");
    result = validator.isPostalCode("sample", "PR");
    result = validator.isPostalCode("sample", "PT");
    result = validator.isPostalCode("sample", "RO");
    result = validator.isPostalCode("sample", "RU");
    result = validator.isPostalCode("sample", "SA");
    result = validator.isPostalCode("sample", "SE");
    result = validator.isPostalCode("sample", "SG");
    result = validator.isPostalCode("sample", "SI");
    result = validator.isPostalCode("sample", "SK");
    result = validator.isPostalCode("sample", "TH");
    result = validator.isPostalCode("sample", "TN");
    result = validator.isPostalCode("sample", "TW");
    result = validator.isPostalCode("sample", "UA");
    result = validator.isPostalCode("sample", "US");
    result = validator.isPostalCode("sample", "ZA");
    result = validator.isPostalCode("sample", "ZM");
    result = validator.isPostalCode("sample", "any");

    result = validator.isSemVer("sample");

    result = validator.isSurrogatePair("sample");

    result = validator.isTime("sample");
    result = validator.isTime("sample", {} satisfies IsTimeOptions);
    result = validator.isTime("sample", { hourFormat: "hour12" });
    result = validator.isTime("sample", { hourFormat: "hour24" });
    result = validator.isTime("sample", { mode: "default" });
    result = validator.isTime("sample", { mode: "withSeconds" });
    result = validator.isTime("sample", { mode: "withOptionalSeconds" });

    result = validator.isULID("sample");

    const isURLOptions: validator.IsURLOptions = {
        require_host: true,
    };
    result = validator.isURL("sample");
    result = validator.isURL("sample", isURLOptions);

    result = validator.isUUID("sample");
    result = validator.isUUID("sample", "all");
    result = validator.isUUID("sample", "nil");
    result = validator.isUUID("sample", "max");
    result = validator.isUUID("sample", "1");
    result = validator.isUUID("sample", "2");
    result = validator.isUUID("sample", "3");
    result = validator.isUUID("sample", "4");
    result = validator.isUUID("sample", "5");
    result = validator.isUUID("sample", "6");
    result = validator.isUUID("sample", "7");
    result = validator.isUUID("sample", "8");
    result = validator.isUUID("sample", 1);
    result = validator.isUUID("sample", 2);
    result = validator.isUUID("sample", 3);
    result = validator.isUUID("sample", 4);
    result = validator.isUUID("sample", 5);
    result = validator.isUUID("sample", 6);
    result = validator.isUUID("sample", 7);
    result = validator.isUUID("sample", 8);

    result = validator.isUppercase("sample");

    result = validator.isVariableWidth("sample");

    result = validator.isVAT("AT999 9999 00", "AT");
    result = validator.isVAT("BE999 9999 00", "BE");
    result = validator.isVAT("BG999 9999 00", "BG");
    result = validator.isVAT("HR999 9999 00", "HR");
    result = validator.isVAT("CY999 9999 00", "CY");
    result = validator.isVAT("CZ999 9999 00", "CZ");
    result = validator.isVAT("DK999 9999 00", "DK");
    result = validator.isVAT("EE999 9999 00", "EE");
    result = validator.isVAT("FI999 9999 00", "FI");
    result = validator.isVAT("FR999 9999 00", "FR");
    result = validator.isVAT("DE999 9999 00", "DE");
    result = validator.isVAT("EL999 9999 00", "EL");
    result = validator.isVAT("HU999 9999 00", "HU");
    result = validator.isVAT("IE999 9999 00", "IE");
    result = validator.isVAT("IT999 9999 00", "IT");
    result = validator.isVAT("LV999 9999 00", "LV");
    result = validator.isVAT("LT999 9999 00", "LT");
    result = validator.isVAT("LU999 9999 00", "LU");
    result = validator.isVAT("MT999 9999 00", "MT");
    result = validator.isVAT("NL999 9999 00", "NL");
    result = validator.isVAT("PL999 9999 00", "PL");
    result = validator.isVAT("PT999 9999 00", "PT");
    result = validator.isVAT("RO999 9999 00", "RO");
    result = validator.isVAT("SK999 9999 00", "SK");
    result = validator.isVAT("SI999 9999 00", "SI");
    result = validator.isVAT("ES999 9999 00", "ES");
    result = validator.isVAT("SE999 9999 00", "SE");
    result = validator.isVAT("AL999 9999 00", "AL");
    result = validator.isVAT("MK999 9999 00", "MK");
    result = validator.isVAT("AU999 9999 00", "AU");
    result = validator.isVAT("BY999 9999 00", "BY");
    result = validator.isVAT("CA999 9999 00", "CA");
    result = validator.isVAT("IS999 9999 00", "IS");
    result = validator.isVAT("IN999 9999 00", "IN");
    result = validator.isVAT("ID999 9999 00", "ID");
    result = validator.isVAT("IL999 9999 00", "IL");
    result = validator.isVAT("KZ999 9999 00", "KZ");
    result = validator.isVAT("NZ999 9999 00", "NZ");
    result = validator.isVAT("NG999 9999 00", "NG");
    result = validator.isVAT("NO999 9999 00", "NO");
    result = validator.isVAT("PH999 9999 00", "PH");
    result = validator.isVAT("RU999 9999 00", "RU");
    result = validator.isVAT("SM999 9999 00", "SM");
    result = validator.isVAT("SA999 9999 00", "SA");
    result = validator.isVAT("RS999 9999 00", "RS");
    result = validator.isVAT("CH999 9999 00", "CH");
    result = validator.isVAT("TR999 9999 00", "TR");
    result = validator.isVAT("UA999 9999 00", "UA");
    result = validator.isVAT("GB999 9999 00", "GB");
    result = validator.isVAT("UZ999 9999 00", "UZ");
    result = validator.isVAT("AR999 9999 00", "AR");
    result = validator.isVAT("BO999 9999 00", "BO");
    result = validator.isVAT("BR999 9999 00", "BR");
    result = validator.isVAT("CL999 9999 00", "CL");
    result = validator.isVAT("CO999 9999 00", "CO");
    result = validator.isVAT("CR999 9999 00", "CR");
    result = validator.isVAT("EC999 9999 00", "EC");
    result = validator.isVAT("SV999 9999 00", "SV");
    result = validator.isVAT("GT999 9999 00", "GT");
    result = validator.isVAT("HN999 9999 00", "HN");
    result = validator.isVAT("MX999 9999 00", "MX");
    result = validator.isVAT("NI999 9999 00", "NI");
    result = validator.isVAT("PA999 9999 00", "PA");
    result = validator.isVAT("PY999 9999 00", "PY");
    result = validator.isVAT("PE999 9999 00", "PE");
    result = validator.isVAT("DO999 9999 00", "DO");
    result = validator.isVAT("UY999 9999 00", "UY");
    result = validator.isVAT("VE999 9999 00", "VE");

    result = validator.isWhitelisted("sample", "abc");
    result = validator.isWhitelisted("sample", ["a", "b", "c"]);

    result = validator.matches("foobar", "foo/i");
    result = validator.matches("foobar", "foo", "i");
    result = validator.matches("foobar", result ? "foo/i" : "foo");

    result = validator.isSlug("cs_67CZ");
}

// **************
// * Sanitizers *
// **************

{
    let result: string;

    result = validator.blacklist("sample", "abc");

    result = validator.escape("sample");

    result = validator.unescape("sample");

    result = validator.ltrim("sample");
    result = validator.ltrim("sample", " ");

    const normalizeEmailOptions: validator.NormalizeEmailOptions = {};
    let normalizeResult: string | false;
    normalizeResult = validator.normalizeEmail("sample");
    normalizeResult = validator.normalizeEmail("sample", normalizeEmailOptions);

    result = validator.rtrim("sample");
    result = validator.rtrim("sample", " ");

    result = validator.stripLow("sample");
    result = validator.stripLow("sample", true);
}

{
    let result: boolean;

    result = validator.toBoolean(any);
    result = validator.toBoolean(any, true);
}

{
    let result: Date | null;

    result = validator.toDate(any);
}

{
    let result: number;

    result = validator.toFloat(any);

    result = validator.toInt(any);
    result = validator.toInt(any, 10);
}

{
    // $ExpectType boolean
    validator.isStrongPassword("sample23#@test");
    // $ExpectType boolean
    validator.isStrongPassword("sample23#@test", {});
    // $ExpectType boolean
    validator.isStrongPassword("sample23#@test", {
        minLength: -1,
        minLowercase: -1,
        minUppercase: -1,
        minNumbers: -1,
        minSymbols: -1,
        pointsPerUnique: -1,
        pointsPerRepeat: -1,
        pointsForContainingLower: -1,
        pointsForContainingUpper: -1,
        pointsForContainingNumber: -1,
        pointsForContainingSymbol: -1,
    });
    // $ExpectType boolean
    validator.isStrongPassword("sample23#@test", { returnScore: false });
    // $ExpectType number
    validator.isStrongPassword("sample23#@test", { returnScore: true });
    // $ExpectType boolean | number
    validator.isStrongPassword("sample23#@test", { returnScore: Math.random() > 0.5 });
}

{
    let result: string;

    result = validator.trim("sample");
    result = validator.trim("sample", " ");

    result = validator.whitelist("sample", "abc");
}

{
    let str: string;
    str = validator.toString([123, 456, "123", "456", true, false]);
}

{
    let ver: string;
    ver = validator.version;
}

{
    validator.isISO8601("sample", { strict: true, strictSeparator: true });
}
