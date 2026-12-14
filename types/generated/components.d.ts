import type { Schema, Struct } from '@strapi/strapi';

export interface CommonBlockHeading extends Struct.ComponentSchema {
  collectionName: 'components_common_block_headings';
  info: {
    displayName: 'Block Heading';
  };
  attributes: {
    description: Schema.Attribute.Text;
    heading: Schema.Attribute.String;
    SubHeading: Schema.Attribute.String;
  };
}

export interface CommonButton extends Struct.ComponentSchema {
  collectionName: 'components_common_buttons';
  info: {
    displayName: 'Button';
  };
  attributes: {
    link: Schema.Attribute.String;
    text: Schema.Attribute.String;
  };
}

export interface CommonCardInfo extends Struct.ComponentSchema {
  collectionName: 'components_common_card_infos';
  info: {
    displayName: 'Card Info';
  };
  attributes: {
    info: Schema.Attribute.String;
    title: Schema.Attribute.String;
  };
}

export interface CommonCities extends Struct.ComponentSchema {
  collectionName: 'components_common_cities';
  info: {
    displayName: 'cities';
  };
  attributes: {
    areaCodes: Schema.Attribute.Component<'common.simple-lists', true>;
    name: Schema.Attribute.String;
    region: Schema.Attribute.String;
  };
}

export interface CommonContact extends Struct.ComponentSchema {
  collectionName: 'components_common_contacts';
  info: {
    displayName: 'Contact';
  };
  attributes: {
    blockHeading: Schema.Attribute.Component<'common.block-heading', false>;
    contactCards: Schema.Attribute.Component<'common.contact-cards', true>;
  };
}

export interface CommonContactCards extends Struct.ComponentSchema {
  collectionName: 'components_common_contact_cards';
  info: {
    displayName: 'contactCards';
  };
  attributes: {
    heading: Schema.Attribute.String;
    number: Schema.Attribute.String;
    svg: Schema.Attribute.Text;
    text: Schema.Attribute.String;
  };
}

export interface CommonContactForm extends Struct.ComponentSchema {
  collectionName: 'components_common_contact_forms';
  info: {
    displayName: 'Contact Form';
  };
  attributes: {
    action: Schema.Attribute.String;
    buttonText: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    subText: Schema.Attribute.String;
  };
}

export interface CommonContactNumbers extends Struct.ComponentSchema {
  collectionName: 'components_common_contact_numbers';
  info: {
    displayName: 'contactNumbers';
  };
  attributes: {
    flag: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    number: Schema.Attribute.String;
  };
}

export interface CommonCounterItem extends Struct.ComponentSchema {
  collectionName: 'components_common_counter_items';
  info: {
    displayName: 'Counter Item';
  };
  attributes: {
    afterCountText: Schema.Attribute.String;
    beforeCountText: Schema.Attribute.String;
    countTextColored: Schema.Attribute.Enumeration<['yes', 'no']>;
    countValue: Schema.Attribute.Decimal;
    heading: Schema.Attribute.String;
    subText: Schema.Attribute.String;
  };
}

export interface CommonCounterUp extends Struct.ComponentSchema {
  collectionName: 'components_common_counter_ups';
  info: {
    displayName: 'Counter Up';
  };
  attributes: {
    counterItem: Schema.Attribute.Component<'common.counter-item', true>;
  };
}

export interface CommonCountriesSection extends Struct.ComponentSchema {
  collectionName: 'components_common_countries_sections';
  info: {
    displayName: 'Countries Section';
  };
  attributes: {
    blockHeading: Schema.Attribute.Component<'common.block-heading', false>;
    countries: Schema.Attribute.Relation<'oneToMany', 'api::country.country'>;
    subText: Schema.Attribute.String;
  };
}

export interface CommonCountrySwitch extends Struct.ComponentSchema {
  collectionName: 'components_common_country_switches';
  info: {
    displayName: 'countrySwitch';
  };
  attributes: {
    flag: Schema.Attribute.String;
    name: Schema.Attribute.String;
  };
}

export interface CommonDescriptionListsBasic extends Struct.ComponentSchema {
  collectionName: 'components_common_description_lists_basics';
  info: {
    displayName: 'Description Lists Basic';
  };
  attributes: {
    blockHeading: Schema.Attribute.Component<'common.block-heading', false>;
    layoutType: Schema.Attribute.Enumeration<['BASIC', 'LISTS ON RIGHT']>;
    lists: Schema.Attribute.Component<'common.simple-lists', true>;
  };
}

export interface CommonDetailsCard extends Struct.ComponentSchema {
  collectionName: 'components_common_details_cards';
  info: {
    displayName: 'Details Card';
  };
  attributes: {
    cardInfo: Schema.Attribute.Component<'common.card-info', true>;
    heading: Schema.Attribute.String;
  };
}

export interface CommonFaq extends Struct.ComponentSchema {
  collectionName: 'components_common_faqs';
  info: {
    displayName: 'FAQ';
  };
  attributes: {
    blockHeading: Schema.Attribute.Component<'common.block-heading', false>;
    is_open: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    qna: Schema.Attribute.Component<'common.qna', true>;
  };
}

export interface CommonLogo extends Struct.ComponentSchema {
  collectionName: 'components_common_logos';
  info: {
    displayName: 'Logo';
  };
  attributes: {
    height: Schema.Attribute.Integer;
    logo: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    width: Schema.Attribute.Integer;
  };
}

export interface CommonQna extends Struct.ComponentSchema {
  collectionName: 'components_common_qnas';
  info: {
    displayName: 'qna';
  };
  attributes: {
    answer: Schema.Attribute.Text;
    question: Schema.Attribute.String;
  };
}

export interface CommonServiceDescription extends Struct.ComponentSchema {
  collectionName: 'components_common_service_descriptions';
  info: {
    displayName: 'Description Lists';
  };
  attributes: {
    content: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    svg: Schema.Attribute.Text;
    tags_link: Schema.Attribute.String;
  };
}

export interface CommonServicesLists1 extends Struct.ComponentSchema {
  collectionName: 'components_common_services_lists_1s';
  info: {
    displayName: 'Description Info';
  };
  attributes: {
    blockHeading: Schema.Attribute.Component<'common.block-heading', false>;
    descriptionLists: Schema.Attribute.Component<
      'common.service-description',
      true
    >;
    layoutType: Schema.Attribute.Enumeration<
      [
        'SVG WITH TAGS',
        'SVG ON TOP',
        'SVG ON LEFT',
        'NUMBERED LISTS',
        'LISTS IN GRID',
        'BLACK BACKGROUND',
        'HEADING & CONTENT',
      ]
    >;
    listsPerRow: Schema.Attribute.Enumeration<['THREE', 'FOUR']>;
  };
}

export interface CommonSimpleLists extends Struct.ComponentSchema {
  collectionName: 'components_common_simple_lists';
  info: {
    displayName: 'Simple Lists';
  };
  attributes: {
    text: Schema.Attribute.String;
  };
}

export interface CommonTeam extends Struct.ComponentSchema {
  collectionName: 'components_common_teams';
  info: {
    displayName: 'Team';
  };
  attributes: {
    blockHeading: Schema.Attribute.Component<'common.block-heading', false>;
    teamMembers: Schema.Attribute.Component<'common.team-members', true>;
  };
}

export interface CommonTeamMembers extends Struct.ComponentSchema {
  collectionName: 'components_common_team_members';
  info: {
    displayName: 'Team Members';
  };
  attributes: {
    description: Schema.Attribute.String;
    designation: Schema.Attribute.String;
    image: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    name: Schema.Attribute.String;
  };
}

export interface FooterCompanyAddresses extends Struct.ComponentSchema {
  collectionName: 'components_footer_company_addresses';
  info: {
    displayName: 'companyAddresses';
  };
  attributes: {
    address: Schema.Attribute.Blocks;
    contactNumbers: Schema.Attribute.Component<'common.contact-numbers', true>;
  };
}

export interface FooterCompanyInformation extends Struct.ComponentSchema {
  collectionName: 'components_footer_company_informations';
  info: {
    displayName: 'Company Information';
  };
  attributes: {
    countriesSection: Schema.Attribute.Component<
      'footer.countries-section',
      false
    >;
    main: Schema.Attribute.Component<'footer.main', false>;
  };
}

export interface FooterCountries extends Struct.ComponentSchema {
  collectionName: 'components_footer_countries';
  info: {
    displayName: 'Countries';
  };
  attributes: {
    flag: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    name: Schema.Attribute.String;
    number: Schema.Attribute.String;
  };
}

export interface FooterCountriesSection extends Struct.ComponentSchema {
  collectionName: 'components_footer_countries_sections';
  info: {
    displayName: 'Countries Section';
  };
  attributes: {
    countries: Schema.Attribute.Component<'footer.countries', true>;
    heading: Schema.Attribute.String;
  };
}

export interface FooterFooterBottom extends Struct.ComponentSchema {
  collectionName: 'components_footer_footer_bottoms';
  info: {
    displayName: 'Footer Bottom';
  };
  attributes: {
    Copyright: Schema.Attribute.String;
    socialMedia: Schema.Attribute.Component<'footer.social-media', true>;
  };
}

export interface FooterLinks extends Struct.ComponentSchema {
  collectionName: 'components_footer_links';
  info: {
    displayName: 'links';
  };
  attributes: {
    link: Schema.Attribute.String;
    name: Schema.Attribute.String;
  };
}

export interface FooterMain extends Struct.ComponentSchema {
  collectionName: 'components_footer_mains';
  info: {
    displayName: 'main';
  };
  attributes: {
    companyAddresses: Schema.Attribute.Component<
      'footer.company-addresses',
      true
    >;
    heading: Schema.Attribute.String;
  };
}

export interface FooterSocialMedia extends Struct.ComponentSchema {
  collectionName: 'components_footer_social_medias';
  info: {
    displayName: 'Social Media';
  };
  attributes: {
    link: Schema.Attribute.String;
    name: Schema.Attribute.String;
  };
}

export interface FooterSubFooter extends Struct.ComponentSchema {
  collectionName: 'components_footer_sub_footers';
  info: {
    displayName: 'Sub Footer';
  };
  attributes: {
    heading: Schema.Attribute.String;
    links: Schema.Attribute.Component<'footer.links', true>;
  };
}

export interface FooterSubcoun extends Struct.ComponentSchema {
  collectionName: 'components_footer_subcouns';
  info: {
    displayName: 'subcoun';
  };
  attributes: {};
}

export interface HeroAnimationComponentsAnimation
  extends Struct.ComponentSchema {
  collectionName: 'components_hero_animation_components_animations';
  info: {
    displayName: 'animation';
  };
  attributes: {};
}

export interface HeroAnimationComponentsAnimationType2
  extends Struct.ComponentSchema {
  collectionName: 'components_hero_animation_components_animation_type2s';
  info: {
    displayName: 'AnimationType2';
  };
  attributes: {
    bottomLeft: Schema.Attribute.String;
    bottomRight: Schema.Attribute.String;
    boxText1: Schema.Attribute.String;
    boxText2: Schema.Attribute.String;
    boxText3: Schema.Attribute.String;
    boxText4: Schema.Attribute.String;
    topLeft: Schema.Attribute.String;
    topRight: Schema.Attribute.String;
  };
}

export interface HeroAnimationComponentsAnimationType3
  extends Struct.ComponentSchema {
  collectionName: 'components_hero_animation_components_animation_type3s';
  info: {
    displayName: 'AnimationType3';
  };
  attributes: {
    bottomItems: Schema.Attribute.Component<
      'hero-animation-components.bottom-items',
      true
    > &
      Schema.Attribute.SetMinMax<
        {
          max: 3;
        },
        number
      >;
    heading: Schema.Attribute.String;
    OrbitalItems: Schema.Attribute.Component<
      'hero-animation-components.orbital-items',
      true
    > &
      Schema.Attribute.SetMinMax<
        {
          max: 6;
        },
        number
      >;
    SubHeading: Schema.Attribute.String;
    svg: Schema.Attribute.Text;
  };
}

export interface HeroAnimationComponentsAnimationType4
  extends Struct.ComponentSchema {
  collectionName: 'components_hero_animation_components_animation_type4s';
  info: {
    displayName: 'AnimationType4';
  };
  attributes: {
    bottomText: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    OrbitalItems: Schema.Attribute.Component<
      'hero-animation-components.orbital-items',
      true
    > &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
        },
        number
      >;
    subHeading: Schema.Attribute.String;
    svg: Schema.Attribute.Text;
  };
}

export interface HeroAnimationComponentsAnimationType5
  extends Struct.ComponentSchema {
  collectionName: 'components_hero_animation_components_animation_type5s';
  info: {
    displayName: 'AnimationType5';
  };
  attributes: {
    dialerGrid: Schema.Attribute.Component<
      'hero-animation-components.dialer-grid',
      true
    >;
    heading: Schema.Attribute.String;
    number: Schema.Attribute.Integer;
    subText: Schema.Attribute.String;
    svg: Schema.Attribute.Text;
  };
}

export interface HeroAnimationComponentsAnimationType6
  extends Struct.ComponentSchema {
  collectionName: 'components_hero_animation_components_animation_type6s';
  info: {
    displayName: 'AnimationType6';
  };
  attributes: {
    bottomText1: Schema.Attribute.String;
    bottomText2: Schema.Attribute.String;
    OrbitalItems: Schema.Attribute.Component<
      'hero-animation-components.orbital-items',
      true
    > &
      Schema.Attribute.SetMinMax<
        {
          max: 6;
        },
        number
      >;
    OuterItems: Schema.Attribute.Component<
      'hero-animation-components.orbital-items',
      true
    > &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
        },
        number
      >;
    subHeading: Schema.Attribute.String;
    svg: Schema.Attribute.Text;
  };
}

export interface HeroAnimationComponentsAnimationType7
  extends Struct.ComponentSchema {
  collectionName: 'components_hero_animation_components_animation_type7s';
  info: {
    displayName: 'AnimationType7';
  };
  attributes: {
    heading: Schema.Attribute.String;
    OrbitalItems: Schema.Attribute.Component<
      'hero-animation-components.orbital-items',
      true
    > &
      Schema.Attribute.SetMinMax<
        {
          max: 6;
        },
        number
      >;
    subHeading: Schema.Attribute.String;
    svg: Schema.Attribute.Text;
  };
}

export interface HeroAnimationComponentsAnimationType8
  extends Struct.ComponentSchema {
  collectionName: 'components_hero_animation_components_animation_type8s';
  info: {
    displayName: 'AnimationType8';
  };
  attributes: {
    heading1: Schema.Attribute.String;
    heading2: Schema.Attribute.String;
    OrbitalItems: Schema.Attribute.Component<
      'hero-animation-components.orbital-items',
      true
    > &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
        },
        number
      >;
    statsValues: Schema.Attribute.Component<
      'hero-animation-components.staus-values',
      true
    > &
      Schema.Attribute.SetMinMax<
        {
          max: 3;
        },
        number
      >;
  };
}

export interface HeroAnimationComponentsBottomItems
  extends Struct.ComponentSchema {
  collectionName: 'components_hero_animation_components_bottom_items';
  info: {
    displayName: 'bottomItems';
  };
  attributes: {
    name: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface HeroAnimationComponentsDialerGrid
  extends Struct.ComponentSchema {
  collectionName: 'components_hero_animation_components_dialer_grids';
  info: {
    displayName: 'Dialer Grid';
  };
  attributes: {
    number: Schema.Attribute.String;
    text: Schema.Attribute.String;
  };
}

export interface HeroAnimationComponentsNetworkData
  extends Struct.ComponentSchema {
  collectionName: 'components_hero_animation_components_network_data';
  info: {
    displayName: 'Network Data';
  };
  attributes: {};
}

export interface HeroAnimationComponentsOrbitalItems
  extends Struct.ComponentSchema {
  collectionName: 'components_hero_animation_components_orbital_items';
  info: {
    displayName: 'OrbitalItems';
  };
  attributes: {
    svg: Schema.Attribute.Text;
    text: Schema.Attribute.String;
  };
}

export interface HeroAnimationComponentsRoutes extends Struct.ComponentSchema {
  collectionName: 'components_hero_animation_components_routes';
  info: {
    displayName: 'Routes';
  };
  attributes: {
    code: Schema.Attribute.String;
    rate: Schema.Attribute.String;
    text: Schema.Attribute.String;
    time: Schema.Attribute.String;
  };
}

export interface HeroAnimationComponentsStausValues
  extends Struct.ComponentSchema {
  collectionName: 'components_hero_animation_components_staus_values';
  info: {
    displayName: 'Staus Values';
  };
  attributes: {
    text: Schema.Attribute.String;
    type: Schema.Attribute.String;
  };
}

export interface HeroAnimationComponentsType1 extends Struct.ComponentSchema {
  collectionName: 'components_hero_animation_components_type1s';
  info: {
    displayName: 'AnimationType1';
  };
  attributes: {
    bottomLeftText: Schema.Attribute.String;
    bottomRightText: Schema.Attribute.String;
    button1Text: Schema.Attribute.String;
    button2Text: Schema.Attribute.String;
    routes: Schema.Attribute.Component<
      'hero-animation-components.routes',
      true
    >;
    statusValues: Schema.Attribute.Component<
      'hero-animation-components.staus-values',
      true
    >;
    svg: Schema.Attribute.Text;
    topHeading: Schema.Attribute.String;
  };
}

export interface HeroFancyHeading extends Struct.ComponentSchema {
  collectionName: 'components_hero_fancy_headings';
  info: {
    displayName: 'Fancy Heading';
  };
  attributes: {
    text: Schema.Attribute.Text;
    type: Schema.Attribute.Enumeration<['simple', 'fancy', 'underlined']>;
  };
}

export interface HeroFancyHeadingText extends Struct.ComponentSchema {
  collectionName: 'components_hero_fancy_heading_texts';
  info: {
    displayName: 'fancyHeading Text';
  };
  attributes: {};
}

export interface HeroHeroButtons extends Struct.ComponentSchema {
  collectionName: 'components_hero_hero_buttons';
  info: {
    displayName: 'Hero Buttons';
  };
  attributes: {
    button: Schema.Attribute.Component<'common.button', true>;
  };
}

export interface HeroHero1 extends Struct.ComponentSchema {
  collectionName: 'components_hero_hero1s';
  info: {
    displayName: 'Hero1';
  };
  attributes: {
    animation: Schema.Attribute.Relation<
      'oneToOne',
      'api::animation.animation'
    >;
    bottomLists: Schema.Attribute.Component<'common.simple-lists', true>;
    content: Schema.Attribute.Blocks;
    fancyHeading: Schema.Attribute.Component<'hero.fancy-heading', true>;
    heroButtons: Schema.Attribute.Component<'hero.hero-buttons', true>;
    topHeading: Schema.Attribute.String;
  };
}

export interface HomeCta2 extends Struct.ComponentSchema {
  collectionName: 'components_home_cta_2s';
  info: {
    displayName: 'CTA2';
  };
  attributes: {
    blockHeading: Schema.Attribute.Component<'common.block-heading', false>;
    counterUp: Schema.Attribute.Component<'common.counter-up', false>;
    cta2Left: Schema.Attribute.Component<'home.cta-2-left', false>;
    cta2Lists: Schema.Attribute.Component<'home.cta2-right', true>;
  };
}

export interface HomeCta2Left extends Struct.ComponentSchema {
  collectionName: 'components_home_cta_2_lefts';
  info: {
    displayName: 'CTA2Left';
  };
  attributes: {
    blockHeading: Schema.Attribute.Component<'common.block-heading', false>;
    lists: Schema.Attribute.Component<'common.simple-lists', true>;
  };
}

export interface HomeCta3 extends Struct.ComponentSchema {
  collectionName: 'components_home_cta_3s';
  info: {
    displayName: 'CTA3';
  };
  attributes: {
    blockHeading: Schema.Attribute.Component<'common.block-heading', false>;
    buttons: Schema.Attribute.Component<'common.button', true>;
  };
}

export interface HomeCta2Right extends Struct.ComponentSchema {
  collectionName: 'components_home_cta2_rights';
  info: {
    displayName: 'cta2Right';
  };
  attributes: {
    heading: Schema.Attribute.String;
    SubHeading: Schema.Attribute.String;
    svg: Schema.Attribute.Text;
  };
}

export interface HomeFaq extends Struct.ComponentSchema {
  collectionName: 'components_home_faqs';
  info: {
    displayName: 'CTA';
  };
  attributes: {
    blockHeading: Schema.Attribute.Component<'common.block-heading', false>;
    ctaLists: Schema.Attribute.Component<'home.faq-lists', true>;
  };
}

export interface HomeFaqLists extends Struct.ComponentSchema {
  collectionName: 'components_home_faq_lists';
  info: {
    displayName: 'ctaLists';
  };
  attributes: {
    blockHeading: Schema.Attribute.Component<'common.block-heading', false>;
    buttons: Schema.Attribute.Component<'common.button', true>;
    lists: Schema.Attribute.Component<'common.simple-lists', true>;
    type: Schema.Attribute.Enumeration<['light', 'dark']>;
  };
}

export interface HomeMarquee extends Struct.ComponentSchema {
  collectionName: 'components_home_marquees';
  info: {
    displayName: 'Marquee';
  };
  attributes: {
    heading: Schema.Attribute.String;
    lists: Schema.Attribute.Component<'common.simple-lists', true>;
  };
}

export interface NavigationDropdowns extends Struct.ComponentSchema {
  collectionName: 'components_navigation_dropdowns';
  info: {
    displayName: 'dropdowns';
  };
  attributes: {
    desc: Schema.Attribute.String;
    link: Schema.Attribute.String;
    name: Schema.Attribute.String;
    subDropdowns: Schema.Attribute.Component<'navigation.sub-dropdowns', true>;
    svg: Schema.Attribute.Text;
  };
}

export interface NavigationLinks extends Struct.ComponentSchema {
  collectionName: 'components_navigation_links';
  info: {
    displayName: 'Links';
  };
  attributes: {
    dropdowns: Schema.Attribute.Component<'navigation.dropdowns', true>;
    link: Schema.Attribute.String;
    name: Schema.Attribute.String;
    type: Schema.Attribute.Enumeration<['multi', 'simple', 'single', 'link']>;
  };
}

export interface NavigationPreHeader extends Struct.ComponentSchema {
  collectionName: 'components_navigation_pre_headers';
  info: {
    displayName: 'Pre Header';
  };
  attributes: {
    countrySwitch: Schema.Attribute.Component<'common.country-switch', true>;
    leftText1: Schema.Attribute.String;
    leftText2: Schema.Attribute.String;
    leftText3: Schema.Attribute.String;
    Phonenumber: Schema.Attribute.String;
  };
}

export interface NavigationSubDropdowns extends Struct.ComponentSchema {
  collectionName: 'components_navigation_sub_dropdowns';
  info: {
    displayName: 'subDropdowns';
  };
  attributes: {
    desc: Schema.Attribute.String;
    link: Schema.Attribute.String;
    name: Schema.Attribute.String;
    svg: Schema.Attribute.Text;
  };
}

export interface PbxPlansPbxPlans extends Struct.ComponentSchema {
  collectionName: 'components_pbx_plans_pbx_plans';
  info: {
    displayName: 'PBX Plans';
  };
  attributes: {
    country: Schema.Attribute.String;
    flag: Schema.Attribute.String;
    has_landline: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<false>;
    plan: Schema.Attribute.Component<'pbx-plans.plan', true>;
  };
}

export interface PbxPlansPbxPlansComponent extends Struct.ComponentSchema {
  collectionName: 'components_pbx_plans_pbx_plans_components';
  info: {
    displayName: 'Pbx Plans Component';
  };
  attributes: {
    blockHeading: Schema.Attribute.Component<'common.block-heading', false>;
    plans: Schema.Attribute.Component<'pbx-plans.pbx-plans', true>;
  };
}

export interface PbxPlansPlan extends Struct.ComponentSchema {
  collectionName: 'components_pbx_plans_plans';
  info: {
    displayName: 'plan';
  };
  attributes: {
    landline_mobile_price: Schema.Attribute.String;
    landline_price: Schema.Attribute.String;
    minutes_included: Schema.Attribute.String;
    overage: Schema.Attribute.String;
    plan_type: Schema.Attribute.Enumeration<
      ['Starter', 'Growth', 'Business', 'Enterprise']
    >;
    plus: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    price: Schema.Attribute.String;
  };
}

export interface PricingBottomCards extends Struct.ComponentSchema {
  collectionName: 'components_pricing_bottom_cards';
  info: {
    displayName: 'bottomCards';
  };
  attributes: {
    heading: Schema.Attribute.String;
    text: Schema.Attribute.String;
  };
}

export interface PricingCliRoutes extends Struct.ComponentSchema {
  collectionName: 'components_pricing_cli_routes';
  info: {
    displayName: 'CLI Routes';
  };
  attributes: {
    blockHeading: Schema.Attribute.Component<'common.block-heading', false>;
    bottomCards: Schema.Attribute.Component<'pricing.bottom-cards', true>;
    bottomNote: Schema.Attribute.String;
    table: Schema.Attribute.Component<'pricing.cli-routes-table', true>;
  };
}

export interface PricingCliRoutesTable extends Struct.ComponentSchema {
  collectionName: 'components_pricing_cli_routes_tables';
  info: {
    displayName: 'cliRoutesTable';
  };
  attributes: {
    designation: Schema.Attribute.String;
    u100_500k: Schema.Attribute.String;
    u100k: Schema.Attribute.String;
    u1m: Schema.Attribute.String;
    u500_1m: Schema.Attribute.String;
  };
}

export interface PricingComparisionTable extends Struct.ComponentSchema {
  collectionName: 'components_pricing_comparision_tables';
  info: {
    displayName: 'comparisionTable';
  };
  attributes: {
    business: Schema.Attribute.Component<'pricing.starter', false>;
    businessPlus: Schema.Attribute.Component<'pricing.starter', false>;
    enterprise: Schema.Attribute.Component<'pricing.starter', false>;
    enterprisePlus: Schema.Attribute.Component<'pricing.starter', false>;
    feature: Schema.Attribute.String;
    growth: Schema.Attribute.Component<'pricing.starter', false>;
    starter: Schema.Attribute.Component<'pricing.starter', false>;
  };
}

export interface PricingComparisons extends Struct.ComponentSchema {
  collectionName: 'components_pricing_comparisons';
  info: {
    displayName: 'comparisons';
  };
  attributes: {};
}

export interface PricingCta extends Struct.ComponentSchema {
  collectionName: 'components_pricing_ctas';
  info: {
    displayName: 'CTA';
  };
  attributes: {
    buttons: Schema.Attribute.Component<'hero.hero-buttons', false>;
    description: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    SubHeading: Schema.Attribute.String;
  };
}

export interface PricingFeatureComparison extends Struct.ComponentSchema {
  collectionName: 'components_pricing_feature_comparisons';
  info: {
    displayName: 'Feature Comparison';
  };
  attributes: {
    blockHeading: Schema.Attribute.Component<'common.block-heading', false>;
    comparisionTable: Schema.Attribute.Component<
      'pricing.comparision-table',
      true
    >;
  };
}

export interface PricingPricingGrid extends Struct.ComponentSchema {
  collectionName: 'components_pricing_pricing_grids';
  info: {
    displayName: 'pricingGrid';
  };
  attributes: {
    blockHeading: Schema.Attribute.Component<'common.block-heading', false>;
    tableGrid: Schema.Attribute.Component<'pricing.table-grid', true>;
  };
}

export interface PricingStarter extends Struct.ComponentSchema {
  collectionName: 'components_pricing_starters';
  info: {
    displayName: 'comparisionTableValue';
  };
  attributes: {
    provided: Schema.Attribute.Boolean;
    text: Schema.Attribute.String;
  };
}

export interface PricingTableGrid extends Struct.ComponentSchema {
  collectionName: 'components_pricing_table_grids';
  info: {
    displayName: 'tableGrid';
  };
  attributes: {
    bottomText: Schema.Attribute.String;
    bottomTextValue: Schema.Attribute.String;
    name: Schema.Attribute.String;
    tableBottomText: Schema.Attribute.String;
    topText: Schema.Attribute.String;
    topTextValue: Schema.Attribute.String;
  };
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_media';
  info: {
    displayName: 'Media';
    icon: 'file-video';
  };
  attributes: {
    file: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
  };
}

export interface SharedQuote extends Struct.ComponentSchema {
  collectionName: 'components_shared_quotes';
  info: {
    displayName: 'Quote';
    icon: 'indent';
  };
  attributes: {
    body: Schema.Attribute.Text;
    title: Schema.Attribute.String;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    description: '';
    displayName: 'Rich text';
    icon: 'align-justify';
  };
  attributes: {
    body: Schema.Attribute.RichText;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    description: '';
    displayName: 'Seo';
    icon: 'allergies';
    name: 'Seo';
  };
  attributes: {
    metaDescription: Schema.Attribute.Text & Schema.Attribute.Required;
    metaTitle: Schema.Attribute.String & Schema.Attribute.Required;
    shareImage: Schema.Attribute.Media<'images'>;
  };
}

export interface SharedSlider extends Struct.ComponentSchema {
  collectionName: 'components_shared_sliders';
  info: {
    description: '';
    displayName: 'Slider';
    icon: 'address-book';
  };
  attributes: {
    files: Schema.Attribute.Media<'images', true>;
  };
}

export interface TestimonialsTestimonialData extends Struct.ComponentSchema {
  collectionName: 'components_testimonials_testimonial_data';
  info: {
    displayName: 'testimonialData';
  };
  attributes: {
    description: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    preHeading: Schema.Attribute.String;
    testimonialStats: Schema.Attribute.Component<
      'testimonials.testimonial-stats',
      true
    >;
    user: Schema.Attribute.String;
  };
}

export interface TestimonialsTestimonialStats extends Struct.ComponentSchema {
  collectionName: 'components_testimonials_testimonial_stats';
  info: {
    displayName: 'testimonialStats';
  };
  attributes: {
    text: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

export interface TestimonialsTestimonials extends Struct.ComponentSchema {
  collectionName: 'components_testimonials_testimonials';
  info: {
    displayName: 'Testimonials';
  };
  attributes: {
    blockHeading: Schema.Attribute.Component<'common.block-heading', false>;
    testimonialData: Schema.Attribute.Component<
      'testimonials.testimonial-data',
      true
    >;
  };
}

export interface TimezoneSchedule extends Struct.ComponentSchema {
  collectionName: 'components_timezone_schedules';
  info: {
    displayName: 'schedule';
  };
  attributes: {
    closeTime: Schema.Attribute.Time &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'20:30:00.000'>;
    isWorking: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<true>;
    openTime: Schema.Attribute.Time &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'09:00:00.000'>;
  };
}

export interface TimezoneWorkingSchedule extends Struct.ComponentSchema {
  collectionName: 'components_timezone_working_schedules';
  info: {
    displayName: 'workingSchedule';
  };
  attributes: {
    Friday: Schema.Attribute.Component<'timezone.schedule', false> &
      Schema.Attribute.Required;
    Monday: Schema.Attribute.Component<'timezone.schedule', false> &
      Schema.Attribute.Required;
    Saturday: Schema.Attribute.Component<'timezone.schedule', false> &
      Schema.Attribute.Required;
    Sunday: Schema.Attribute.Component<'timezone.schedule', false> &
      Schema.Attribute.Required;
    Thursday: Schema.Attribute.Component<'timezone.schedule', false> &
      Schema.Attribute.Required;
    Tuesday: Schema.Attribute.Component<'timezone.schedule', false> &
      Schema.Attribute.Required;
    Wednesday: Schema.Attribute.Component<'timezone.schedule', false> &
      Schema.Attribute.Required;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'common.block-heading': CommonBlockHeading;
      'common.button': CommonButton;
      'common.card-info': CommonCardInfo;
      'common.cities': CommonCities;
      'common.contact': CommonContact;
      'common.contact-cards': CommonContactCards;
      'common.contact-form': CommonContactForm;
      'common.contact-numbers': CommonContactNumbers;
      'common.counter-item': CommonCounterItem;
      'common.counter-up': CommonCounterUp;
      'common.countries-section': CommonCountriesSection;
      'common.country-switch': CommonCountrySwitch;
      'common.description-lists-basic': CommonDescriptionListsBasic;
      'common.details-card': CommonDetailsCard;
      'common.faq': CommonFaq;
      'common.logo': CommonLogo;
      'common.qna': CommonQna;
      'common.service-description': CommonServiceDescription;
      'common.services-lists-1': CommonServicesLists1;
      'common.simple-lists': CommonSimpleLists;
      'common.team': CommonTeam;
      'common.team-members': CommonTeamMembers;
      'footer.company-addresses': FooterCompanyAddresses;
      'footer.company-information': FooterCompanyInformation;
      'footer.countries': FooterCountries;
      'footer.countries-section': FooterCountriesSection;
      'footer.footer-bottom': FooterFooterBottom;
      'footer.links': FooterLinks;
      'footer.main': FooterMain;
      'footer.social-media': FooterSocialMedia;
      'footer.sub-footer': FooterSubFooter;
      'footer.subcoun': FooterSubcoun;
      'hero-animation-components.animation': HeroAnimationComponentsAnimation;
      'hero-animation-components.animation-type2': HeroAnimationComponentsAnimationType2;
      'hero-animation-components.animation-type3': HeroAnimationComponentsAnimationType3;
      'hero-animation-components.animation-type4': HeroAnimationComponentsAnimationType4;
      'hero-animation-components.animation-type5': HeroAnimationComponentsAnimationType5;
      'hero-animation-components.animation-type6': HeroAnimationComponentsAnimationType6;
      'hero-animation-components.animation-type7': HeroAnimationComponentsAnimationType7;
      'hero-animation-components.animation-type8': HeroAnimationComponentsAnimationType8;
      'hero-animation-components.bottom-items': HeroAnimationComponentsBottomItems;
      'hero-animation-components.dialer-grid': HeroAnimationComponentsDialerGrid;
      'hero-animation-components.network-data': HeroAnimationComponentsNetworkData;
      'hero-animation-components.orbital-items': HeroAnimationComponentsOrbitalItems;
      'hero-animation-components.routes': HeroAnimationComponentsRoutes;
      'hero-animation-components.staus-values': HeroAnimationComponentsStausValues;
      'hero-animation-components.type1': HeroAnimationComponentsType1;
      'hero.fancy-heading': HeroFancyHeading;
      'hero.fancy-heading-text': HeroFancyHeadingText;
      'hero.hero-buttons': HeroHeroButtons;
      'hero.hero1': HeroHero1;
      'home.cta-2': HomeCta2;
      'home.cta-2-left': HomeCta2Left;
      'home.cta-3': HomeCta3;
      'home.cta2-right': HomeCta2Right;
      'home.faq': HomeFaq;
      'home.faq-lists': HomeFaqLists;
      'home.marquee': HomeMarquee;
      'navigation.dropdowns': NavigationDropdowns;
      'navigation.links': NavigationLinks;
      'navigation.pre-header': NavigationPreHeader;
      'navigation.sub-dropdowns': NavigationSubDropdowns;
      'pbx-plans.pbx-plans': PbxPlansPbxPlans;
      'pbx-plans.pbx-plans-component': PbxPlansPbxPlansComponent;
      'pbx-plans.plan': PbxPlansPlan;
      'pricing.bottom-cards': PricingBottomCards;
      'pricing.cli-routes': PricingCliRoutes;
      'pricing.cli-routes-table': PricingCliRoutesTable;
      'pricing.comparision-table': PricingComparisionTable;
      'pricing.comparisons': PricingComparisons;
      'pricing.cta': PricingCta;
      'pricing.feature-comparison': PricingFeatureComparison;
      'pricing.pricing-grid': PricingPricingGrid;
      'pricing.starter': PricingStarter;
      'pricing.table-grid': PricingTableGrid;
      'shared.media': SharedMedia;
      'shared.quote': SharedQuote;
      'shared.rich-text': SharedRichText;
      'shared.seo': SharedSeo;
      'shared.slider': SharedSlider;
      'testimonials.testimonial-data': TestimonialsTestimonialData;
      'testimonials.testimonial-stats': TestimonialsTestimonialStats;
      'testimonials.testimonials': TestimonialsTestimonials;
      'timezone.schedule': TimezoneSchedule;
      'timezone.working-schedule': TimezoneWorkingSchedule;
    }
  }
}
