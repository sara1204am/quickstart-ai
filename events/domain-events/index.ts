export interface DomainEvent {
  id: string;
  type: string;
  aggregateId: string;
  payload: any;
  timestamp: string;
}

export class EventPublisher {
  static async publish(event: DomainEvent) {
    console.log(`[EventPublisher] Publishing event: ${event.type} for ${event.aggregateId}`);
    // Integration with Redis/RabbitMQ/Kafka would happen here
  }
}
