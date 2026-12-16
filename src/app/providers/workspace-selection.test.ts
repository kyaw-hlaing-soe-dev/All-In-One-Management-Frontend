import { describe, expect, it } from 'vitest'
import { demoSessionFixture } from '../../../tests/mocks/fixtures/session.fixture'
import { getBusinessForOrganization } from './workspace-selection'

describe('getBusinessForOrganization', () => {
  it('selects only the business associated with the active organization slug', () => {
    expect(getBusinessForOrganization(demoSessionFixture.businesses, 'yangon-apparel')).toEqual(
      demoSessionFixture.businesses[0],
    )
    expect(
      getBusinessForOrganization(demoSessionFixture.businesses, 'another-shop'),
    ).toBeUndefined()
    expect(getBusinessForOrganization(demoSessionFixture.businesses, null)).toBeUndefined()
  })
})
