/**
 * @file selectCategoryHandler.js
 * @description Handle Category selection for Update Topic form
 */

/**
 * @function selectCategoryHandler
 * @description Handle Category selection for Update Topic form
 * @param {Event} event - category selection event
 * @param {Function} setSelectCategory - category selection
 * @returns {String} category value
 */
export default function selectCategoryHandler(event, setSelectCategory) {
  const selectedValue = event.target.value;
  return setSelectCategory(selectedValue);
}
