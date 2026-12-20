/// <reference types="node" />

import { EventEmitter2 } from "eventemitter2";
import { Server } from "http";
import { Stream } from "stream";

export = cote;

declare function cote(options?: cote.DiscoveryOptions): typeof cote;

declare namespace cote {
    interface ActorOptions extends Partial<RequesterAdvertisement>, Partial<ResponderAdvertisement> {
        lazy?: boolean | undefined;
    }

    type Reply<Result> = (error: any, result: Result) => void;
    type Handler<Data extends object = Record<string, any>, Result = any> = (
        request: Data & Event,
        reply: Reply<Result>,
    ) => void;

    interface Send {
        <Result = any>(type: string, callback: Reply<Result>): void;
        <Result = any>(type: string, data: object, callback: Reply<Result>): void;
        <Result = any>(type: string, data?: object): Promise<Result>;
        <Result = any, Request extends Event = Event & Record<string, any>>(
            request: Request,
            callback: Reply<Result>,
        ): void;
        <Result = any, Request extends Event = Event & Record<string, any>>(request: Request): Promise<Result>;
    }

    interface Actor {
        readonly closed: boolean;
        on<Data extends object = Record<string, any>, Result = any>(type: string, handler: Handler<Data, Result>): this;
        off<Data extends object = Record<string, any>, Result = any>(
            type: string,
            handler: Handler<Data, Result>,
        ): this;
        send: Send;
        close(): void;
    }

    function on<Data extends object = Record<string, any>, Result = any>(
        type: string,
        handler: Handler<Data, Result>,
    ): typeof cote;
    function off<Data extends object = Record<string, any>, Result = any>(
        type: string,
        handler: Handler<Data, Result>,
    ): typeof cote;
    const send: Send;
    function create(options?: ActorOptions, discoveryOptions?: DiscoveryOptions): Actor;
    function drain(options?: { timeout?: number | undefined }): Promise<void>;

    abstract class Component extends EventEmitter2 {
        constructor(
            /**
             * Configuration which controls the data being advertised for auto-discovery.
             */
            advertisement: Advertisement,
            /**
             * Controls the network-layer configuration and environments for components.
             */
            discoveryOptions?: DiscoveryOptions,
        );

        /**
         * Closes socket and stops discovery.
         */
        close(): void;
    }

    class Requester extends Component {
        constructor(
            /**
             * Configuration which controls the data being advertised for auto-discovery.
             */
            advertisement: RequesterAdvertisement,
            /**
             * Controls the network-layer configuration and environments for components.
             */
            discoveryOptions?: DiscoveryOptions,
        );

        /**
         * Queues a request until a Responder is available, and once so, delivers
         * the request. Requests are dispatched to Responders in a round-robin way.
         *
         * @param event Request.
         */
        send<T extends Event>(event: T): Promise<any>;

        /**
         * Queues a request until a Responder is available, and once so, delivers
         * the request. Requests are dispatched to Responders in a round-robin way.
         *
         * @param event Request.
         * @param callback Function to execute after getting a result.
         */
        send<T extends Event>(event: T, callback: (error: any, result: any) => void): void;
    }

    /**
     * Configuration which controls the data being advertised for auto-discovery.
     */
    interface RequesterAdvertisement extends Advertisement {
        routeByType?: boolean | undefined;
        timeout?: number | undefined;

        /**
         * Request types that a Requester can send.
         */
        requests?: string[] | undefined;
    }

    class Responder extends Component {
        constructor(
            /**
             * Configuration which controls the data being advertised for auto-discovery.
             */
            advertisement: ResponderAdvertisement,
            /**
             * Controls the network-layer configuration and environments for components.
             */
            discoveryOptions?: DiscoveryOptions,
        );

        /**
         * Listens to internal `cote:added` and `cote:removed` events.
         *
         * @param listener Callback.
         */
        on(
            type: "cote:added" | "cote:removed",
            listener: (event: Status) => void,
        ): this;

        /**
         * Responds to certain requests from a Requester.
         *
         * @param type Type. May be wildcarded or namespaced like in EventEmitter2.
         * @param listener Callback. Should return a result.
         */
        on<T extends Event>(
            type: string | string[],
            listener:
                | ((event: T, callback: (error: any, result: any) => void) => void)
                | ((event: T) => Promise<any>),
        ): this;
    }

    /**
     * Configuration which controls the data being advertised for auto-discovery.
     */
    interface ResponderAdvertisement extends Advertisement {
        routeByType?: boolean | undefined;

        /**
         * Request types that a Responder can listen to.
         */
        respondsTo?: string[] | undefined;

        /**
         * Advertisement attribute that lets you target a subgroup of responders using the __subset property of a request.
         */
        subset?: string | undefined;
    }

    class Publisher extends Component {
        constructor(
            /**
             * Configuration which controls the data being advertised for auto-discovery.
             */
            advertisement: PublisherAdvertisement,
            /**
             * Controls the network-layer configuration and environments for components.
             */
            discoveryOptions?: DiscoveryOptions,
        );

        /**
         * Publishes an event to all Subscribers. Does not wait for results. If
         * there are no Subscribers listening, the event is lost.
         *
         * @param type EventEmitter-compatible type.
         * @param event Request.
         */
        publish<T extends Event>(
            type: string,
            event: T,
        ): void;
    }

    /**
     * Configuration which controls the data being advertised for auto-discovery.
     */
    interface PublisherAdvertisement extends Advertisement {
        /**
         * Event types that a Publisher can publish.
         */
        broadcasts?: string[] | undefined;
    }

    class Subscriber extends Component {
        constructor(
            /**
             * Configuration which controls the data being advertised for auto-discovery.
             */
            advertisement: SubscriberAdvertisement,
            /**
             * Controls the network-layer configuration and environments for components.
             */
            discoveryOptions?: DiscoveryOptions,
        );

        /**
         * Subscribes to events emitted from a Publisher.
         *
         * @param type Type. May be wildcarded or namespaced like in EventEmitter2.
         * @param listener Callback. Returns nothing.
         */
        on<T extends Event>(
            type: string | string[],
            listener: (event: T) => void,
        ): this;
    }

    /**
     * Configuration which controls the data being advertised for auto-discovery.
     */
    interface SubscriberAdvertisement extends Advertisement {
        /**
         * Event types that a Subscriber can listen to.
         */
        subscribesTo?: string[] | undefined;
    }

    class Sockend extends Component {
        /**
         * Exposes APIs directly to front-end. Make sure to use namespaces.
         */
        constructor(
            io: {
                of(namespace: string): {
                    readonly sockets: object;
                    on(event: "connection", listener: (socket: any) => void): unknown;
                    emit(event: string, data: any): unknown;
                    to(room: string): { emit(event: string, data: any): unknown };
                };
            },
            /**
             * Configuration which controls the data being advertised for auto-discovery.
             */
            advertisement: SockendAdvertisement,
            /**
             * Controls the network-layer configuration and environments for components.
             */
            discoveryOptions?: DiscoveryOptions,
        );
    }

    /**
     * Configuration which controls the data being advertised for auto-discovery.
     */
    interface SockendAdvertisement extends ResponderAdvertisement, PublisherAdvertisement {}

    class Monitor extends Component {
        constructor(
            /**
             * Configuration which controls the data being advertised for auto-discovery.
             */
            advertisement: MonitorAdvertisement,
            /**
             * Controls the network-layer configuration and environments for components.
             */
            discoveryOptions?: DiscoveryOptions,
            stream?: Stream,
        );
    }

    /**
     * Configuration which controls the data being advertised for auto-discovery.
     */
    interface MonitorAdvertisement extends Advertisement {
        /**
         * Port for Monitor to listen on. By default will start searching from 8000.
         */
        port?: number | string | undefined;
    }

    /**
     * Displays the cote ecosystem running in your environment in a nice graph.
     *
     * @param port Open in browser to see network graph in action.
     */
    function MonitoringTool(port: number): {
        monitor: Monitor;
        server: Server;
    };

    /**
     * Takes average response times of each connected socket and balances requests
     * among them accordingly.
     */
    class TimeBalancedRequester extends Requester {
        /**
         * How long to wait for response before neglecting its calculation time,
         * in milliseconds.
         */
        CALCULATION_TIMEOUT: number;

        /**
         * How many requests to make before exploring a random server for response
         * time improvement.
         */
        MAX_REQUESTS: number;

        /**
         * How often to check whether a response arrived. Readonly because used in
         * constructor right after being set.
         */
        readonly SAMPLE_INTERVAL: number;
    }

    /**
     * Keeps track of open, pending requests for each known Responder. Each new
     * request goes to the Responder with the minimum open requests.
     */
    class PendingBalancedRequester extends Requester {}

    /**
     * Event is nothing but object with `type`.
     */
    interface Event {
        type: string;
    }

    /**
     * Internal `cote:added` and `cote:removed` events.
     */
    interface Status extends Event {
        advertisement: StatusAdvertisement;
    }

    /**
     * Advertisement in internal `cote:added` and `cote:removed` events.
     */
    interface StatusAdvertisement
        extends RequesterAdvertisement, ResponderAdvertisement, PublisherAdvertisement, SubscriberAdvertisement
    {}

    /**
     * Configuration which controls the data being advertised for auto-discovery.
     */
    interface Advertisement {
        name: string;

        /**
         * Maps to a socket.io namespace. Shields a service from the rest of the
         * system. Components with different namespaces won't recognize each other
         * and try to communicate.
         */
        namespace?: string | undefined;

        /**
         * Tunes the performance by grouping certain components. Two components
         * with exact same `environment`s with different `key`s wouldn't be able
         * to communicate. Think of it as `${environment}_${key}`.
         */
        key?: string | undefined;
    }

    /**
     * Controls the network-layer configuration and environments for components.
     */
    interface DiscoveryOptions {
        port?: number | undefined;
        environment?: string | undefined;
        useHostNames?: boolean | undefined;
        logUnknownEvents?: boolean | undefined;

        /**
         * Use Redis for discovery instead of UDP. A URL overrides the host and port.
         */
        redis?: {
            url?: string | undefined;
            host?: string | undefined;
            port?: number | undefined;
            username?: string | undefined;
            password?: string | undefined;
            db?: number | undefined;
        } | undefined;

        /**
         * Multicast address if using multicast.
         */
        multicast?: string | undefined;

        /**
         * Broadcast address if using broadcast.
         */
        broadcast?: string | undefined;

        /**
         * Address to bind to.
         */
        address?: string | undefined;

        /**
         * How often to broadcast a hello packet in milliseconds.
         */
        helloInterval?: number | undefined;

        /**
         * How often to to check for missing nodes in milliseconds.
         */
        checkInterval?: number | undefined;

        /**
         * Consider a node dead if not seen in this many milliseconds.
         */
        nodeTimeout?: number | undefined;

        /**
         * Consider a master node dead if not seen in this many milliseconds.
         */
        masterTimeout?: number | undefined;

        /**
         * Skips key equality checks when logging.
         */
        monitor?: boolean | undefined;

        /**
         * If false, disables `helloLogsEnabled` and `statusLogsEnabled` no matter
         * what value they have, and also own hello log.
         */
        log?: boolean | undefined;

        /**
         * Notifies when another service goes online.
         */
        helloLogsEnabled?: boolean | undefined;

        /**
         * Notifies when another service goes online or offline. If false, disables
         * `helloLogsEnabled` as well.
         */
        statusLogsEnabled?: boolean | undefined;

        /**
         * Ignores messages from other services within the same process.
         */
        ignoreProcess?: boolean | undefined;

        /**
         * Prevents Monitor from drawing.
         */
        disableScreen?: boolean | undefined;

        /**
         * Milliseconds between emissions of own status for monitoring.
         */
        statusInterval?: number | undefined;
    }
}
