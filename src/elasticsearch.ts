import { Client } from '@elastic/elasticsearch';
import { ClusterHealthResponse } from '@elastic/elasticsearch/lib/api/types';
import { winstonLogger } from '@heloyom/shared-develope-tools';
import { config } from '@auth/config';
import { Logger } from 'winston';

const log: Logger = winstonLogger(`${config.ELASTIC_SEARCH_URL}`, 'authElasticSearchServer', 'debug');

export const elasticSearchClient = new Client({
    node: 'https://45fb648eb6df4127af1354332284366b.us-central1.gcp.cloud.es.io:443',
    auth: {
        apiKey: 'eTBLVjc1Z0JIT1l4ejJrYVI3eGU6WmEyLTFvSUZ6RU41d3FkanVsbVcwZw=='
    },
    serverMode: 'serverless',
});


export async function checkConnection(): Promise<void> {
    let isConnected = false;

    log.info(`Auth Elasticsearch connecting to Elasticsearch...`);
    while (!isConnected) {
        try {
            const health: ClusterHealthResponse = await elasticSearchClient.cluster.health({});
            log.info(`Auth Elasticsearch health status - ${health.status}`);
            isConnected = true;
        } catch (error) {
            log.error('Connection to Elasticsearch failed. Retrying...');
            log.log('error', 'Auth checkConnection() method:', error);
        }
    }
}