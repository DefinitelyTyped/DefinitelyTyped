declare namespace GoogleAppsScript {
    namespace AdminLicenseManager {
        namespace Collection {
            interface LicenseAssignmentsCollection {
                get(
                    productId: string,
                    skuId: string,
                    userId: string,
                ): AdminLicenseManager.Schema.LicenseAssignment;
                insert(
                    $resource: AdminLicenseManager.Schema.LicenseAssignmentInsert,
                    productId: string,
                    skuId: string,
                ): AdminLicenseManager.Schema.LicenseAssignment;
                listForProduct(
                    productId: string,
                    customerId: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        maxResults?: number | null | undefined;
                        pageToken?: string | null | undefined;
                    },
                ): AdminLicenseManager.Schema.LicenseAssignmentList;
                listForProductAndSku(
                    productId: string,
                    skuId: string,
                    customerId: string,
                    args?: GoogleAppsScript.StandardParameters & {
                        maxResults?: number | null | undefined;
                        pageToken?: string | null | undefined;
                    },
                ): AdminLicenseManager.Schema.LicenseAssignmentList;
                patch(
                    $resource: AdminLicenseManager.Schema.LicenseAssignment,
                    productId: string,
                    skuId: string,
                    userId: string,
                ): AdminLicenseManager.Schema.LicenseAssignment;
                remove(
                    productId: string,
                    skuId: string,
                    userId: string,
                ): AdminLicenseManager.Schema.Empty;
                update(
                    $resource: AdminLicenseManager.Schema.LicenseAssignment,
                    productId: string,
                    skuId: string,
                    userId: string,
                ): AdminLicenseManager.Schema.LicenseAssignment;
            }
        }
        namespace Schema {
            // eslint-disable-next-line @typescript-eslint/no-empty-interface
            interface Empty {
            }
            interface LicenseAssignment {
                etags?: string | null | undefined;
                kind?: string | null | undefined;
                productId?: string | null | undefined;
                productName?: string | null | undefined;
                selfLink?: string | null | undefined;
                skuId?: string | null | undefined;
                skuName?: string | null | undefined;
                userId?: string | null | undefined;
            }
            interface LicenseAssignmentInsert {
                userId?: string | null | undefined;
            }
            interface LicenseAssignmentList {
                etag?: string | null | undefined;
                items?: AdminLicenseManager.Schema.LicenseAssignment[] | null | undefined;
                kind?: string | null | undefined;
                nextPageToken?: string | null | undefined;
            }
        }
    }
    interface AdminLicenseManager {
        LicenseAssignments: AdminLicenseManager.Collection.LicenseAssignmentsCollection;
        // Create a new instance of LicenseAssignment
        newLicenseAssignment(): AdminLicenseManager.Schema.LicenseAssignment;
        // Create a new instance of LicenseAssignmentInsert
        newLicenseAssignmentInsert(): AdminLicenseManager.Schema.LicenseAssignmentInsert;
    }
}

/**
 * The `AdminLicenseManager` advanced service must be enabled.
 */
declare var AdminLicenseManager: GoogleAppsScript.AdminLicenseManager | undefined;
