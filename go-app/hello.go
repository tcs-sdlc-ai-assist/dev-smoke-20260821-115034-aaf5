package main

import "fmt"

// main is an installation probe that confirms Go runs inside the sandbox.
func main() {
	fmt.Println("go-hello-from-jail")
}
