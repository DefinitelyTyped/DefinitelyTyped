export interface StringMap {
    [name: string]: string;
}

/**
 * A claim value accepted by the V2_0/V3_0 pre token generation trigger response, which supports
 * string, number, boolean, arrays of those, and nested JSON objects.
 * @see https://docs.aws.amazon.com/cognito/latest/developerguide/user-pool-lambda-pre-token-generation.html#user-pool-lambda-pre-token-generation-event-versions
 */
export type ClaimValue = string | number | boolean | ClaimValue[] | { [name: string]: ClaimValue };

export interface ClaimsMap {
    [name: string]: ClaimValue;
}

export type ChallengeName =
    | "PASSWORD_VERIFIER"
    | "SMS_MFA"
    | "DEVICE_SRP_AUTH"
    | "DEVICE_PASSWORD_VERIFIER"
    | "ADMIN_NO_SRP_AUTH"
    | "SRP_A";

export interface ChallengeResult {
    challengeName: ChallengeName;
    challengeResult: boolean;
    challengeMetadata?: undefined;
}

export interface CustomChallengeResult {
    challengeName: "CUSTOM_CHALLENGE";
    challengeResult: boolean;
    challengeMetadata?: string | undefined;
}

/**
 * Common attributes shared by all User Pool Lambda Trigger Events
 * @see https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-identity-pools-working-with-aws-lambda-triggers.html#cognito-user-pools-lambda-trigger-event-parameter-shared
 */
export interface BaseTriggerEvent<T extends string> {
    version: string;
    region: string;
    userPoolId: string;
    triggerSource: T;
    userName: string;
    callerContext: {
        awsSdkVersion: string;
        clientId: string;
    };
    request: {};
    response: {};
}
