import type { Schema, Struct } from '@strapi/strapi';

export interface BlocksBulletList extends Struct.ComponentSchema {
  collectionName: 'components_blocks_bullet_lists';
  info: {
    displayName: 'Bullet List';
    icon: 'bulletList';
  };
  attributes: {
    eyebrow: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    intro: Schema.Attribute.Text;
    items: Schema.Attribute.Component<'elements.bullet-item', true> &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    style: Schema.Attribute.Enumeration<['bullets', 'numbers', 'checks']> &
      Schema.Attribute.DefaultTo<'bullets'>;
  };
}

export interface BlocksCtaBanner extends Struct.ComponentSchema {
  collectionName: 'components_blocks_cta_banners';
  info: {
    displayName: 'Cta Banner';
    icon: 'cursor';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.cta', false>;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    subheading: Schema.Attribute.Text;
  };
}

export interface BlocksDetailsList extends Struct.ComponentSchema {
  collectionName: 'components_blocks_details_lists';
  info: {
    description: 'Label/value rows such as Program, Industry, Market, Link.';
    displayName: 'Details List';
    icon: 'layer';
  };
  attributes: {
    eyebrow: Schema.Attribute.String;
    heading: Schema.Attribute.String;
    intro: Schema.Attribute.Text;
    rows: Schema.Attribute.Component<'elements.detail-row', true> &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
  };
}

export interface BlocksDivider extends Struct.ComponentSchema {
  collectionName: 'components_blocks_dividers';
  info: {
    displayName: 'Divider';
    icon: 'collapse';
  };
  attributes: {
    style: Schema.Attribute.Enumeration<['line', 'space']> &
      Schema.Attribute.DefaultTo<'line'>;
  };
}

export interface BlocksFaqSection extends Struct.ComponentSchema {
  collectionName: 'components_blocks_faq_sections';
  info: {
    displayName: 'Faq Section';
    icon: 'question';
  };
  attributes: {
    heading: Schema.Attribute.String;
    items: Schema.Attribute.Component<'shared.faq-item', true>;
  };
}

export interface BlocksFeatureGrid extends Struct.ComponentSchema {
  collectionName: 'components_blocks_feature_grids';
  info: {
    displayName: 'Feature Grid';
    icon: 'apps';
  };
  attributes: {
    features: Schema.Attribute.Component<'elements.feature', true>;
    heading: Schema.Attribute.String;
    subheading: Schema.Attribute.Text;
  };
}

export interface BlocksHero extends Struct.ComponentSchema {
  collectionName: 'components_blocks_heros';
  info: {
    displayName: 'Hero';
    icon: 'landscape';
  };
  attributes: {
    ctas: Schema.Attribute.Component<'shared.cta', true>;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    image: Schema.Attribute.Media<'images'>;
    subheading: Schema.Attribute.Text;
  };
}

export interface BlocksImage extends Struct.ComponentSchema {
  collectionName: 'components_blocks_images';
  info: {
    description: 'One image or video. full-width = edge to edge, narrow = text column width.';
    displayName: 'Image';
    icon: 'picture';
  };
  attributes: {
    alt: Schema.Attribute.String;
    caption: Schema.Attribute.String;
    file: Schema.Attribute.Media<'images' | 'videos'> &
      Schema.Attribute.Required;
    width: Schema.Attribute.Enumeration<['full-width', 'narrow']> &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'full-width'>;
  };
}

export interface BlocksImageGallery extends Struct.ComponentSchema {
  collectionName: 'components_blocks_image_galleries';
  info: {
    displayName: 'Image Gallery';
    icon: 'dashboard';
  };
  attributes: {
    heading: Schema.Attribute.String;
    images: Schema.Attribute.Component<'shared.media', true>;
  };
}

export interface BlocksImageGrid extends Struct.ComponentSchema {
  collectionName: 'components_blocks_image_grids';
  info: {
    description: 'Columns side by side; each column stacks its own images (e.g. 2 squares | 1 portrait).';
    displayName: 'Image Grid';
    icon: 'slideshow';
  };
  attributes: {
    columns: Schema.Attribute.Component<'elements.image-column', true> &
      Schema.Attribute.SetMinMax<
        {
          max: 4;
          min: 1;
        },
        number
      >;
  };
}

export interface BlocksLogoCloud extends Struct.ComponentSchema {
  collectionName: 'components_blocks_logo_clouds';
  info: {
    displayName: 'Logo Cloud';
    icon: 'grid';
  };
  attributes: {
    heading: Schema.Attribute.String;
    logos: Schema.Attribute.Media<'images', true>;
  };
}

export interface BlocksPricingTable extends Struct.ComponentSchema {
  collectionName: 'components_blocks_pricing_tables';
  info: {
    displayName: 'Pricing Table';
    icon: 'priceTag';
  };
  attributes: {
    heading: Schema.Attribute.String;
    plans: Schema.Attribute.Component<'elements.pricing-plan', true>;
    subheading: Schema.Attribute.Text;
  };
}

export interface BlocksQuote extends Struct.ComponentSchema {
  collectionName: 'components_blocks_quotes';
  info: {
    displayName: 'Quote';
    icon: 'quote';
  };
  attributes: {
    authorCompany: Schema.Attribute.String;
    authorImage: Schema.Attribute.Media<'images'>;
    authorName: Schema.Attribute.String;
    authorRole: Schema.Attribute.String;
    quote: Schema.Attribute.Text & Schema.Attribute.Required;
  };
}

export interface BlocksRichTextSection extends Struct.ComponentSchema {
  collectionName: 'components_blocks_rich_text_sections';
  info: {
    displayName: 'Rich Text Section';
    icon: 'feather';
  };
  attributes: {
    content: Schema.Attribute.Component<'shared.rich-text', false>;
    heading: Schema.Attribute.String;
  };
}

export interface BlocksSectionHeading extends Struct.ComponentSchema {
  collectionName: 'components_blocks_section_headings';
  info: {
    description: 'Eyebrow label, heading and short intro, e.g. "/ Details".';
    displayName: 'Section Heading';
    icon: 'hashtag';
  };
  attributes: {
    eyebrow: Schema.Attribute.String;
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    intro: Schema.Attribute.Text;
  };
}

export interface BlocksSpacer extends Struct.ComponentSchema {
  collectionName: 'components_blocks_spacers';
  info: {
    description: 'Empty vertical space. Sizes shrink on mobile.';
    displayName: 'Spacer';
    icon: 'expand';
  };
  attributes: {
    hideOnMobile: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    size: Schema.Attribute.Enumeration<
      ['xs-16px', 'sm-32px', 'md-64px', 'lg-96px', 'xl-128px', 'xxl-192px']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'md-64px'>;
  };
}

export interface BlocksStatsRow extends Struct.ComponentSchema {
  collectionName: 'components_blocks_stats_rows';
  info: {
    displayName: 'Stats Row';
    icon: 'chartBubble';
  };
  attributes: {
    heading: Schema.Attribute.String;
    stats: Schema.Attribute.Component<'shared.stat', true>;
  };
}

export interface BlocksTestimonialSection extends Struct.ComponentSchema {
  collectionName: 'components_blocks_testimonial_sections';
  info: {
    displayName: 'Testimonial Section';
    icon: 'quote';
  };
  attributes: {
    heading: Schema.Attribute.String;
    testimonials: Schema.Attribute.Component<'shared.testimonial', true>;
  };
}

export interface BlocksText extends Struct.ComponentSchema {
  collectionName: 'components_blocks_texts';
  info: {
    description: 'Rich text: paragraphs, lists, links, inline images.';
    displayName: 'Text';
    icon: 'feather';
  };
  attributes: {
    body: Schema.Attribute.RichText &
      Schema.Attribute.Required &
      Schema.Attribute.CustomField<
        'plugin::ckeditor5.CKEditor',
        {
          preset: 'defaultHtml';
        }
      >;
  };
}

export interface BlocksVideoEmbed extends Struct.ComponentSchema {
  collectionName: 'components_blocks_video_embeds';
  info: {
    displayName: 'Video Embed';
    icon: 'play';
  };
  attributes: {
    caption: Schema.Attribute.String;
    poster: Schema.Attribute.Media<'images'>;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsBulletItem extends Struct.ComponentSchema {
  collectionName: 'components_elements_bullet_items';
  info: {
    displayName: 'Bullet Item';
    icon: 'bulletList';
  };
  attributes: {
    description: Schema.Attribute.Text;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsDetailRow extends Struct.ComponentSchema {
  collectionName: 'components_elements_detail_rows';
  info: {
    displayName: 'Detail Row';
    icon: 'layer';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<true>;
    url: Schema.Attribute.String;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsFeature extends Struct.ComponentSchema {
  collectionName: 'components_elements_features';
  info: {
    displayName: 'Feature';
    icon: 'star';
  };
  attributes: {
    description: Schema.Attribute.Text;
    icon: Schema.Attribute.Media<'images'>;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsFooterColumn extends Struct.ComponentSchema {
  collectionName: 'components_elements_footer_columns';
  info: {
    displayName: 'Footer Column';
    icon: 'layout';
  };
  attributes: {
    heading: Schema.Attribute.String & Schema.Attribute.Required;
    links: Schema.Attribute.Component<'elements.nav-link', true>;
  };
}

export interface ElementsGridImage extends Struct.ComponentSchema {
  collectionName: 'components_elements_grid_images';
  info: {
    description: 'fill = stretch to the height of the tallest column (crops to fit).';
    displayName: 'Grid Image';
    icon: 'picture';
  };
  attributes: {
    alt: Schema.Attribute.String;
    aspectRatio: Schema.Attribute.Enumeration<
      ['original', 'square', 'portrait', 'landscape', 'wide', 'fill']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'original'>;
    caption: Schema.Attribute.String;
    file: Schema.Attribute.Media<'images' | 'videos'> &
      Schema.Attribute.Required;
  };
}

export interface ElementsImageColumn extends Struct.ComponentSchema {
  collectionName: 'components_elements_image_columns';
  info: {
    description: 'One column of the grid. Images stack top to bottom.';
    displayName: 'Image Column';
    icon: 'layout';
  };
  attributes: {
    images: Schema.Attribute.Component<'elements.grid-image', true> &
      Schema.Attribute.SetMinMax<
        {
          min: 1;
        },
        number
      >;
    width: Schema.Attribute.Enumeration<
      ['equal', 'one-third', 'half', 'two-thirds']
    > &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<'equal'>;
  };
}

export interface ElementsListItem extends Struct.ComponentSchema {
  collectionName: 'components_elements_list_items';
  info: {
    displayName: 'List Item';
    icon: 'bulletList';
  };
  attributes: {
    text: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsNavLink extends Struct.ComponentSchema {
  collectionName: 'components_elements_nav_links';
  info: {
    displayName: 'Nav Link';
    icon: 'link';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    openInNewTab: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsPricingPlan extends Struct.ComponentSchema {
  collectionName: 'components_elements_pricing_plans';
  info: {
    displayName: 'Pricing Plan';
    icon: 'priceTag';
  };
  attributes: {
    cta: Schema.Attribute.Component<'shared.cta', false>;
    description: Schema.Attribute.Text;
    features: Schema.Attribute.Component<'elements.list-item', true>;
    highlighted: Schema.Attribute.Boolean & Schema.Attribute.DefaultTo<false>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
    period: Schema.Attribute.String;
    price: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface ElementsProcessStep extends Struct.ComponentSchema {
  collectionName: 'components_elements_process_steps';
  info: {
    displayName: 'Process Step';
    icon: 'oneToMany';
  };
  attributes: {
    description: Schema.Attribute.Text;
    step: Schema.Attribute.Integer & Schema.Attribute.Required;
    title: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedAddress extends Struct.ComponentSchema {
  collectionName: 'components_shared_addresses';
  info: {
    displayName: 'Address';
    icon: 'pinMap';
  };
  attributes: {
    city: Schema.Attribute.String;
    country: Schema.Attribute.String;
    postalCode: Schema.Attribute.String;
    region: Schema.Attribute.String;
    street: Schema.Attribute.String;
  };
}

export interface SharedCta extends Struct.ComponentSchema {
  collectionName: 'components_shared_ctas';
  info: {
    displayName: 'Cta';
    icon: 'cursor';
  };
  attributes: {
    label: Schema.Attribute.String & Schema.Attribute.Required;
    style: Schema.Attribute.Enumeration<['primary', 'secondary', 'ghost']> &
      Schema.Attribute.DefaultTo<'primary'>;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedFaqItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_faq_items';
  info: {
    displayName: 'Faq Item';
    icon: 'question';
  };
  attributes: {
    answer: Schema.Attribute.Blocks & Schema.Attribute.Required;
    question: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedMedia extends Struct.ComponentSchema {
  collectionName: 'components_shared_medias';
  info: {
    displayName: 'Media';
    icon: 'picture';
  };
  attributes: {
    alt: Schema.Attribute.String;
    caption: Schema.Attribute.String;
    file: Schema.Attribute.Media<'images' | 'files' | 'videos'>;
  };
}

export interface SharedMetaSocial extends Struct.ComponentSchema {
  collectionName: 'components_shared_meta_socials';
  info: {
    displayName: 'Meta Social';
    icon: 'connector';
  };
  attributes: {
    description: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 65;
      }>;
    image: Schema.Attribute.Media<'images'>;
    socialNetwork: Schema.Attribute.Enumeration<
      ['Facebook', 'Twitter', 'LinkedIn']
    > &
      Schema.Attribute.Required;
    title: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
  };
}

export interface SharedRichText extends Struct.ComponentSchema {
  collectionName: 'components_shared_rich_texts';
  info: {
    displayName: 'Rich Text';
    icon: 'feather';
  };
  attributes: {
    body: Schema.Attribute.Blocks;
  };
}

export interface SharedSeo extends Struct.ComponentSchema {
  collectionName: 'components_shared_seos';
  info: {
    displayName: 'Seo';
    icon: 'search';
  };
  attributes: {
    canonicalURL: Schema.Attribute.String;
    keywords: Schema.Attribute.Text;
    metaDescription: Schema.Attribute.Text &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 160;
      }>;
    metaImage: Schema.Attribute.Media<'images'>;
    metaRobots: Schema.Attribute.Enumeration<
      ['index,follow', 'noindex,follow', 'noindex,nofollow']
    > &
      Schema.Attribute.DefaultTo<'index,follow'>;
    metaSocial: Schema.Attribute.Component<'shared.meta-social', true>;
    metaTitle: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 60;
      }>;
    structuredData: Schema.Attribute.JSON;
  };
}

export interface SharedSocialLink extends Struct.ComponentSchema {
  collectionName: 'components_shared_social_links';
  info: {
    displayName: 'Social Link';
    icon: 'link';
  };
  attributes: {
    platform: Schema.Attribute.Enumeration<
      ['Twitter', 'LinkedIn', 'GitHub', 'Instagram', 'Facebook', 'YouTube']
    > &
      Schema.Attribute.Required;
    url: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedStat extends Struct.ComponentSchema {
  collectionName: 'components_shared_stats';
  info: {
    displayName: 'Stat';
    icon: 'chartBubble';
  };
  attributes: {
    description: Schema.Attribute.Text;
    label: Schema.Attribute.String & Schema.Attribute.Required;
    suffix: Schema.Attribute.String;
    value: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedTechItem extends Struct.ComponentSchema {
  collectionName: 'components_shared_tech_items';
  info: {
    displayName: 'Tech Item';
    icon: 'code';
  };
  attributes: {
    category: Schema.Attribute.Enumeration<
      ['Frontend', 'Backend', 'Database', 'DevOps', 'Mobile', 'Other']
    >;
    icon: Schema.Attribute.Media<'images'>;
    name: Schema.Attribute.String & Schema.Attribute.Required;
  };
}

export interface SharedTestimonial extends Struct.ComponentSchema {
  collectionName: 'components_shared_testimonials';
  info: {
    displayName: 'Testimonial';
    icon: 'quote';
  };
  attributes: {
    authorCompany: Schema.Attribute.String;
    authorImage: Schema.Attribute.Media<'images'>;
    authorName: Schema.Attribute.String & Schema.Attribute.Required;
    authorTitle: Schema.Attribute.String;
    quote: Schema.Attribute.Text & Schema.Attribute.Required;
    rating: Schema.Attribute.Integer &
      Schema.Attribute.SetMinMax<
        {
          max: 5;
          min: 1;
        },
        number
      >;
  };
}

declare module '@strapi/strapi' {
  export namespace Public {
    export interface ComponentSchemas {
      'blocks.bullet-list': BlocksBulletList;
      'blocks.cta-banner': BlocksCtaBanner;
      'blocks.details-list': BlocksDetailsList;
      'blocks.divider': BlocksDivider;
      'blocks.faq-section': BlocksFaqSection;
      'blocks.feature-grid': BlocksFeatureGrid;
      'blocks.hero': BlocksHero;
      'blocks.image': BlocksImage;
      'blocks.image-gallery': BlocksImageGallery;
      'blocks.image-grid': BlocksImageGrid;
      'blocks.logo-cloud': BlocksLogoCloud;
      'blocks.pricing-table': BlocksPricingTable;
      'blocks.quote': BlocksQuote;
      'blocks.rich-text-section': BlocksRichTextSection;
      'blocks.section-heading': BlocksSectionHeading;
      'blocks.spacer': BlocksSpacer;
      'blocks.stats-row': BlocksStatsRow;
      'blocks.testimonial-section': BlocksTestimonialSection;
      'blocks.text': BlocksText;
      'blocks.video-embed': BlocksVideoEmbed;
      'elements.bullet-item': ElementsBulletItem;
      'elements.detail-row': ElementsDetailRow;
      'elements.feature': ElementsFeature;
      'elements.footer-column': ElementsFooterColumn;
      'elements.grid-image': ElementsGridImage;
      'elements.image-column': ElementsImageColumn;
      'elements.list-item': ElementsListItem;
      'elements.nav-link': ElementsNavLink;
      'elements.pricing-plan': ElementsPricingPlan;
      'elements.process-step': ElementsProcessStep;
      'shared.address': SharedAddress;
      'shared.cta': SharedCta;
      'shared.faq-item': SharedFaqItem;
      'shared.media': SharedMedia;
      'shared.meta-social': SharedMetaSocial;
      'shared.rich-text': SharedRichText;
      'shared.seo': SharedSeo;
      'shared.social-link': SharedSocialLink;
      'shared.stat': SharedStat;
      'shared.tech-item': SharedTechItem;
      'shared.testimonial': SharedTestimonial;
    }
  }
}
