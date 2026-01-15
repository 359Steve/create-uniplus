import { getApiUrl, isApiPrefix } from '@/utils/config';

/**
 * 通用 uniapp 请求封装
 * @param {UniApp.RequestOptions} config 请求参数
 * @returns Promise<any>
 */
export function uniRequest<T>(config: UniApp.RequestOptions): Promise<T> {
	return new Promise((resolve, reject) => {
		const urls = config.url.split('/');
		const prefixStr = urls.slice(0, 2).join('/');

		if (!isApiPrefix(prefixStr)) {
			throw new Error(`非法的接口前缀: ${prefixStr}`);
		}

		const prefix = prefixStr;
		const fullUrl = `${getApiUrl(prefix)}/${urls.slice(2).join('/')}`;

		// 处理请求头
		const headers = config.header || {};

		uni.request({
			...config,
			url: fullUrl,
			header: headers,
			success: (res) => {
				resolve(res.data as T);
			},
			fail: (err) => {
				reject(err);
			},
		});
	});
}
