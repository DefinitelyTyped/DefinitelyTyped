import { AbstractCrudObject } from "./../abstract-crud-object";
/**
 * AdsPixelDAChecksGet
 * @see {@link https://developers.facebook.com/docs/marketing-api/}
 */
export default class AdsPixelDAChecksGet extends AbstractCrudObject {
    static get Fields(): Readonly<{
        data: "data";
    }>;
    static get ActionSource(): Readonly<{
        app: "APP";
        business_messaging: "BUSINESS_MESSAGING";
        chat: "CHAT";
        email: "EMAIL";
        other: "OTHER";
        phone_call: "PHONE_CALL";
        physical_store: "PHYSICAL_STORE";
        system_generated: "SYSTEM_GENERATED";
        website: "WEBSITE";
    }>;
    static get Capabilities(): Readonly<{
        b2c_marketplace: "B2C_MARKETPLACE";
        c2c_marketplace: "C2C_MARKETPLACE";
        da: "DA";
        daily_deals: "DAILY_DEALS";
        daily_deals_legacy: "DAILY_DEALS_LEGACY";
        ig_product_tagging: "IG_PRODUCT_TAGGING";
        marketplace: "MARKETPLACE";
        marketplace_ads_deprecated: "MARKETPLACE_ADS_DEPRECATED";
        marketplace_shops: "MARKETPLACE_SHOPS";
        mini_shops: "MINI_SHOPS";
        offline_conversions: "OFFLINE_CONVERSIONS";
        shops: "SHOPS";
        universal_checkout: "UNIVERSAL_CHECKOUT";
        whatsapp: "WHATSAPP";
    }>;
    static get Categories(): Readonly<{
        appliances: "APPLIANCES";
        baby_feeding: "BABY_FEEDING";
        baby_transport: "BABY_TRANSPORT";
        beauty: "BEAUTY";
        bedding: "BEDDING";
        cameras: "CAMERAS";
        cameras_and_photos: "CAMERAS_AND_PHOTOS";
        cell_phones_and_smart_watches: "CELL_PHONES_AND_SMART_WATCHES";
        cleaning_supplies: "CLEANING_SUPPLIES";
        clothing: "CLOTHING";
        clothing_accessories: "CLOTHING_ACCESSORIES";
        clo_offer: "CLO_OFFER";
        computers_and_tablets: "COMPUTERS_AND_TABLETS";
        computers_laptops_and_tablets: "COMPUTERS_LAPTOPS_AND_TABLETS";
        computer_components: "COMPUTER_COMPONENTS";
        diapering_and_potty_training: "DIAPERING_AND_POTTY_TRAINING";
        electronics_accessories: "ELECTRONICS_ACCESSORIES";
        electronic_accessories_and_cables: "ELECTRONIC_ACCESSORIES_AND_CABLES";
        empty: "EMPTY";
        furniture: "FURNITURE";
        health: "HEALTH";
        home: "HOME";
        home_goods: "HOME_GOODS";
        household_and_cleaning_supplies: "HOUSEHOLD_AND_CLEANING_SUPPLIES";
        jewelry: "JEWELRY";
        large_appliances: "LARGE_APPLIANCES";
        local_service_business_item: "LOCAL_SERVICE_BUSINESS_ITEM";
        local_service_business_restaurant: "LOCAL_SERVICE_BUSINESS_RESTAURANT";
        nursery: "NURSERY";
        printers_and_scanners: "PRINTERS_AND_SCANNERS";
        printers_scanners_and_fax_machines: "PRINTERS_SCANNERS_AND_FAX_MACHINES";
        product_discount: "PRODUCT_DISCOUNT";
        projectors: "PROJECTORS";
        shoes: "SHOES";
        shoes_and_footwear: "SHOES_AND_FOOTWEAR";
        software: "SOFTWARE";
        televisions_and_monitors: "TELEVISIONS_AND_MONITORS";
        test_child_sub_vertical: "TEST_CHILD_SUB_VERTICAL";
        test_grand_child_sub_vertical: "TEST_GRAND_CHILD_SUB_VERTICAL";
        test_sub_vertical: "TEST_SUB_VERTICAL";
        test_sub_vertical_alias: "TEST_SUB_VERTICAL_ALIAS";
        test_sub_vertical_data_object: "TEST_SUB_VERTICAL_DATA_OBJECT";
        third_party_electronics: "THIRD_PARTY_ELECTRONICS";
        third_party_toys_and_games: "THIRD_PARTY_TOYS_AND_GAMES";
        toys: "TOYS";
        toys_and_games: "TOYS_AND_GAMES";
        tvs_and_monitors: "TVS_AND_MONITORS";
        vehicle_manufacturer: "VEHICLE_MANUFACTURER";
        video_games_and_consoles: "VIDEO_GAMES_AND_CONSOLES";
        video_game_consoles_and_video_games: "VIDEO_GAME_CONSOLES_AND_VIDEO_GAMES";
        video_projectors: "VIDEO_PROJECTORS";
        watches: "WATCHES";
    }>;
    static get ConnectionMethod(): Readonly<{
        all: "ALL";
        app: "APP";
        browser: "BROWSER";
        server: "SERVER";
    }>;
    static get Features(): Readonly<{
        agentic_checkout: "AGENTIC_CHECKOUT";
        agentic_checkout_pre_click: "AGENTIC_CHECKOUT_PRE_CLICK";
        amazon_buy_with_prime: "AMAZON_BUY_WITH_PRIME";
        augmented_reality: "AUGMENTED_REALITY";
        checkout: "CHECKOUT";
        integrated_checkout_lowes: "INTEGRATED_CHECKOUT_LOWES";
        integrated_checkout_meli: "INTEGRATED_CHECKOUT_MELI";
        integrated_checkout_shein: "INTEGRATED_CHECKOUT_SHEIN";
        integrated_checkout_shopee: "INTEGRATED_CHECKOUT_SHOPEE";
        integrated_checkout_walmart: "INTEGRATED_CHECKOUT_WALMART";
        integrated_checkout_zalando: "INTEGRATED_CHECKOUT_ZALANDO";
        live_shopping: "LIVE_SHOPPING";
    }>;
}
