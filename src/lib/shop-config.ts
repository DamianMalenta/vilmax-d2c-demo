/**
 * Feature flag: sklep online.
 *
 * false = warstwa wizerunkowa (PRESTIŻ). Koszyk, ceny, checkout UKRYTE.
 *         PDP pokazuje CTA "Zapytaj o realizację" → kontakt.
 * true  = sklep aktywny. Koszyk, ceny, AddToCartButton widoczne.
 *
 * Aby uruchomić sklep: zmień false → true. Wszystkie komponenty
 * e-commerce (CartDrawer, CartButton, AddToCartButton, ceny) zostają
 * w kodzie i automatycznie się pojawią.
 */
export const SHOP_ENABLED = false;

/** Dane kontaktowe Vilmax (wyekstrahowane z vilmax.pl/kontakt). */
export const CONTACT = {
  phone: "+48 606 978 991",
  email: "biuro@vilmax.pl",
  phoneHref: "tel:+48606978991",
  emailHref: "mailto:biuro@vilmax.pl",
};
