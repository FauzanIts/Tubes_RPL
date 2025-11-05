// backend/src/typeDefs.js
import gql from 'graphql-tag';

export const typeDefs = gql`
  type ATM {
    id: ID!
    name: String!
    bank: String!
    address: String!
    latitude: Float!
    longitude: Float!
    services: [String!]!
    is24h: Boolean!
    status: String!
    cashStatus: String!
  }

  type Report {
    id: ID!
    atm: ATM!
    description: String!
    status: String!
    createdAt: String!
  }

  type DashboardStats {
    totalAtm: Int!
    aktif: Int!
    gangguan: Int!
    uangHabis: Int!
    perBank: [BankCount!]!
    totalReport: Int!
  }

  type BankCount {
    bank: String!
    count: Int!
  }

  type AuthPayload {
    token: String!
    username: String!
  }

  input ATMFilterInput {
    bank: String
    layanan: String
    status: String
  }

  input ATMInput {
    name: String!
    bank: String!
    address: String!
    latitude: Float!
    longitude: Float!
    services: [String!]!
    is24h: Boolean!
    status: String!
    cashStatus: String!
  }

  type Query {
    atms(filter: ATMFilterInput): [ATM!]!
    atm(id: ID!): ATM
    nearestAtms(lat: Float!, lng: Float!, radiusKm: Float = 3): [ATM!]!
    reports: [Report!]!
    dashboardStats: DashboardStats!
  }

  type Mutation {
    adminLogin(username: String!, password: String!): AuthPayload!
    createAtm(data: ATMInput!): ATM!
    updateAtm(id: ID!, data: ATMInput!): ATM!
    deleteAtm(id: ID!): Boolean!

    createReport(atmId: ID!, description: String!): Report!
    updateReportStatus(id: ID!, status: String!): Report!
  }
`;
