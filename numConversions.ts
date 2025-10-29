namespace Math {
    /**
     * To create a dropdown for number values, use numberdropdown instead
     * of textdropdown for the fieldEditor.
     */
    //% subcategory="conversions"
    //% shim=TD_ID
    //% blockId=basePicker
    //% block="$value"
    //% blockHidden=true
    //% value.fieldEditor="numberdropdown"
    //% value.fieldOptions.decompileLiterals=true
    //% value.fieldOptions.values='2,8,10,16'
    //% value.defl='10'
    export function __basePicker(value: number): number {
        return value;
    }

    /**
     * Converts a number to a text string in the specified base (radix).
     * Radix can take values ​​from 2 to 36 (inclusive).
     * @param num The number to convert.
     * @param base The target base (e.g., 2, 8, 16).
     */
    //% subcategory="conversions"
    //% base.shadow="basePicker"
    //% block="Convert number $num to text in base $base"
    //% base.min=2 base.max=36
    export function convertToBase(num: number, base: number): string {

        // Character map for bases up to 36 (0-9, A-Z)
        let characters = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

        // If the base is invalid, return an error message
        if (base < 2 || base > 36) {
            return "Invalid base";
        }

        // Handle zero as a special case
        if (num == 0) {
            return "0";
        }

        // Handle negative numbers (this code only supports positive integers)
        num = Math.abs(Math.floor(num));

        let result = "";
        let remainder = 0;

        // Main algorithm loop:
        // While the number is greater than 0...
        while (num > 0) {
            // 1. Get the remainder after dividing by the base
            remainder = num % base;

            // 2. Find the corresponding character and add it to the START of the result
            result = characters.charAt(remainder) + result;

            // 3. Divide the number by the base (integer division) for the next iteration
            num = Math.floor(num / base);
        }

        return result;
    }

    /**
     * Converts a text string of number in the specified base (radix) to a text string 
     * in the another specified base (radix).
     * Radix can take values ​​from 2 to 36 (inclusive).
     * @param number2convert The text string representing a number to convert.
     * @param fromBase The original base (e.g., 2, 8, 16).
     * @param toBase The target base (e.g., 2, 8, 16).
     */
    //% subcategory="conversions"
    //% base.shadow="basePicker"
    //% block="Convert number $num to text in base $base"
    //% base.min=2 base.max=36
    //% subcategory="conversions"
    //% fromBase.shadow="basePicker"
    //% fromBase.min=2 fromBase.max=36
    //% toBase.shadow="basePicker"
    //% toBase.min=2 toBase.max=36
    //% block="Convert %number2convert from base %fromBase to base %toBase"
    export function convertNumber(number2convert: string, fromBase: number, toBase: number) {
        let toDecimal = parseInt(number2convert, fromBase)
        let result = convertToBase(toDecimal,toBase)
        return result
    }

}