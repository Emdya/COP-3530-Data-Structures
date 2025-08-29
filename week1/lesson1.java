public class lesson1 { /* Creation of a public class  */
public static int findMax(int[] inputArray){ /* Creation of a method thatreturns an integer, an takes in an int array */
  int max = inputArray[0]; // Set variable max to the first element of the array
  for(int i=1; i<inputArray.length; i++){ // Reading through the array starting at index 1.
    if(inputArray[i]>max){ // If the current element is greater than the current max,
      max = inputArray[i]; // We set max to the current element.
    }
  }
  return max; // Return what the max is. 
}
public static void main(String[]args){ // Main Method 
    int[] arr = {3,5,7,2,8,6}; // Creation of an integer array that holds 6 int values. 
    System.out.println(findMax(arr)); // Prints the max value of the array by calling the findMax Method. 
}
}
