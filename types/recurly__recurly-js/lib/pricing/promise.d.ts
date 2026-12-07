import { RecurlyError } from '../error';

// This is modified from ThenPromise https://github.com/then/promise/blob/master/index.d.ts

/**
 * Represents the completion of an asynchronous operation
 */
export interface PricingPromise<T, PricingMethods, Pricing = T, Price = T> extends Promise<T> {
  /**
   * Attaches callbacks for the resolution and/or rejection of the PricingPromise.
   * @param onfulfilled The callback to execute when the PricingPromise is resolved.
   * @param onrejected The callback to execute when the PricingPromise is rejected.
   * @returns A PricingPromise for the completion of which ever callback is executed.
   */
  then<TResult1 = T, TResult2 = never>(
    onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | PricingMethods | null,
    onrejected?: (reason: any) => TResult2 | PromiseLike<TResult2>
  ): PricingPromise<TResult1 | TResult2, PricingMethods, Pricing, Price> & PricingMethods;

  /**
   * Attaches a callback for only the rejection of the PricingPromise.
   * @param onrejected The callback to execute when the PricingPromise is rejected.
   * @returns A PricingPromise for the completion of the callback.
   */
  catch<TResult = never>(
    onrejected?: (reason: RecurlyError) => TResult | PromiseLike<TResult>
  ): PricingPromise<T | TResult, PricingMethods, Pricing, Price> & PricingMethods;

  // Extensions specific to then/promise

  /**
   * Reprices and returns the bound pricing instance.
   * @param onfulfilled The callback to execute with the recalculated price.
   * @param onrejected The callback to execute when the PricingPromise is rejected.
   */
  done(onfulfilled?: (price: Price) => any, onrejected?: (reason: any) => any): Pricing;
}
