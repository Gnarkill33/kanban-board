export const paramsSerializer = (params: object) =>
	Object.entries({ ...params })
		.map(([key, value]) => {
			if (value === undefined || value === '' || value === null) {
				return
			}

			return `${key}=${value}`
		})
		.filter(Boolean)
		.join('&')