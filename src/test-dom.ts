import { GlobalRegistrator } from '@happy-dom/global-registrator'

// Must load before Testing Library, which looks for `document` on import.
GlobalRegistrator.register({ url: 'http://localhost/' })
