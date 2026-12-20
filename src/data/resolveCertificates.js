import certificateFiles from 'virtual:certificates'
import { certificateCatalog } from '../data/portfolio'
import { resolveCertificateFiles } from './certificateResolver'

export { splitCertificates } from './certificateResolver'
export const resolveCertificates = () => resolveCertificateFiles(certificateFiles, certificateCatalog)
