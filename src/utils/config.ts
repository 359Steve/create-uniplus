enum RouteName {
    '/api' = 'http://www.xxxx.com',
}

type Url = keyof typeof RouteName;

export function isApiPrefix(prefix: string): prefix is Url {
    return prefix in RouteName;
}

export function getApiUrl(proxyName: keyof typeof RouteName): string {
    let baseUrl = '';

    // #ifdef H5
    baseUrl = proxyName; // H5端用相对路径走代理请求
    // #endif

    // #ifndef H5
    baseUrl = RouteName[proxyName]; // App、小程序等用绝对路径不走代理
    // #endif

    return baseUrl;
}
